import React, { useCallback, useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Container,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Icon,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Select,
  Radio,
  RadioGroup,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Textarea,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
} from '@chakra-ui/react';
import { CalendarIcon, ClockIcon, MapPinIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { bookingAPI, reviewAPI } from '../services/api';

const formatTime = (timeValue) => {
  if (!timeValue) {
    return '';
  }

  const [hours, minutes] = timeValue.split(':');
  const hour = Number(hours);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const normalizedHour = hour % 12 || 12;
  return `${normalizedHour}:${minutes} ${suffix}`;
};

export default function MyBookings() {
  const { user } = useAuth();
  const bgColor = useColorModeValue('white', 'gray.800');
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDecisionOpen,
    onOpen: onDecisionOpen,
    onClose: onDecisionClose
  } = useDisclosure();

  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBooking, setActiveBooking] = useState(null);
  const [activeReview, setActiveReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    comment: '',
    teaching_quality: 5,
    communication: 5,
    punctuality: 5,
    value_for_money: 5
  });
  const [decisionForm, setDecisionForm] = useState({
    status: 'confirmed',
    meeting_platform: 'google-meet',
    meeting_link: '',
    location_address: '',
    cancellation_reason: ''
  });

  const loadBookings = useCallback(async () => {
    setLoading(true);

    try {
      if (user?.role === 'tutor') {
        const response = await bookingAPI.getTutorBookings();
        setBookings(response?.data?.bookings || []);
        setReviews([]);
      } else {
        const [bookingsResponse, reviewsResponse] = await Promise.all([
          bookingAPI.getUserBookings(),
          reviewAPI.getMyReviews()
        ]);

        setBookings(bookingsResponse?.data?.bookings || []);
        setReviews(reviewsResponse?.data?.reviews || []);
      }
    } catch (error) {
      toast({
        title: 'Failed to load bookings',
        description: error.message || 'Could not fetch bookings.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } finally {
      setLoading(false);
    }
  }, [toast, user?.role]);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [loadBookings, user]);

  const handleCancel = async (bookingId) => {
    try {
      await bookingAPI.cancelBooking(bookingId, 'Cancelled by user');
      await loadBookings();
    } catch (error) {
      toast({
        title: 'Cancel failed',
        description: error.message || 'Could not cancel booking.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const handleConfirmPayment = async (bookingId) => {
    try {
      await bookingAPI.confirmPayment(bookingId, {
        payment_method: 'card',
        transaction_id: `TXN-${Date.now()}`
      });
      await loadBookings();
    } catch (error) {
      toast({
        title: 'Payment failed',
        description: error.message || 'Could not confirm payment.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const handleComplete = async (bookingId) => {
    try {
      await bookingAPI.completeBooking(bookingId);
      await loadBookings();
    } catch (error) {
      toast({
        title: 'Update failed',
        description: error.message || 'Could not complete booking.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const openReviewModal = (booking) => {
    const existingReview = reviews.find((review) => Number(review.tutor_id) === Number(booking.tutor_id));
    setActiveBooking(booking);
    setActiveReview(existingReview || null);
    setReviewForm({
      rating: existingReview?.rating ?? 5,
      title: existingReview?.title ?? '',
      comment: existingReview?.comment ?? '',
      teaching_quality: existingReview?.teaching_quality ?? 5,
      communication: existingReview?.communication ?? 5,
      punctuality: existingReview?.punctuality ?? 5,
      value_for_money: existingReview?.value_for_money ?? 5
    });
    onOpen();
  };

  const openDecisionModal = (booking, status) => {
    setActiveBooking(booking);
    setDecisionForm({
      status,
      meeting_platform: booking.meeting_platform || 'google-meet',
      meeting_link: booking.meeting_link || '',
      location_address: booking.location_address || '',
      cancellation_reason: ''
    });
    onDecisionOpen();
  };

  const submitReview = async () => {
    if (!activeBooking) {
      return;
    }

    try {
      const payload = {
        booking_id: activeBooking.id,
        rating: Number(reviewForm.rating),
        title: reviewForm.title,
        comment: reviewForm.comment,
        teaching_quality: Number(reviewForm.teaching_quality),
        communication: Number(reviewForm.communication),
        punctuality: Number(reviewForm.punctuality),
        value_for_money: Number(reviewForm.value_for_money)
      };

      if (activeReview?.id) {
        await reviewAPI.updateReview(activeReview.id, payload);
      } else {
        await reviewAPI.createReview(payload);
      }

      onClose();
      setActiveReview(null);
      await loadBookings();
      toast({
        title: activeReview?.id ? 'Review updated' : 'Review submitted',
        description: activeReview?.id ? 'Your review has been updated.' : 'Your review has been saved.',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (error) {
      toast({
        title: 'Review failed',
        description: error.message || 'Could not submit review.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await reviewAPI.deleteReview(reviewId);
      await loadBookings();
      toast({
        title: 'Review deleted',
        description: 'Your review has been removed.',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (error) {
      toast({
        title: 'Delete failed',
        description: error.message || 'Could not delete review.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const submitDecision = async () => {
    if (!activeBooking) {
      return;
    }

    try {
      await bookingAPI.respondToBooking(activeBooking.id, decisionForm);
      onDecisionClose();
      await loadBookings();
      toast({
        title: decisionForm.status === 'confirmed' ? 'Booking accepted' : 'Booking declined',
        description: 'The booking status has been updated.',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (error) {
      toast({
        title: 'Update failed',
        description: error.message || 'Could not update booking.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const upcomingBookings = bookings.filter((booking) => ['pending', 'confirmed', 'in-progress'].includes(booking.status));
  const historyBookings = bookings.filter((booking) => ['completed', 'cancelled'].includes(booking.status));

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'green';
      case 'pending':
        return 'yellow';
      case 'completed':
        return 'blue';
      case 'cancelled':
        return 'red';
      default:
        return 'gray';
    }
  };

  const renderBooking = (booking) => {
    const existingReview = user?.role !== 'tutor'
      ? reviews.find((review) => Number(review.tutor_id) === Number(booking.tutor_id))
      : null;
    const counterpartName = user?.role === 'tutor' ? booking.student_name : booking.tutor_name;
    const locationLabel = booking.session_type === 'online' ? 'Online' : 'In-person';
    const detailLabel = booking.session_type === 'online'
      ? (booking.meeting_link ? `${booking.meeting_platform || 'Online'} link shared` : 'Waiting for tutor link')
      : (booking.location_address || 'Waiting for tutor address');
    const bookingAmount = Number(booking.display_amount ?? booking.amount ?? 0);

    return (
      <Card key={booking.id} bg={bgColor} borderRadius="xl" boxShadow="md" w="full">
        <CardBody>
          <HStack justify="space-between" align="start" flexWrap="wrap" spacing={4}>
            <Box flex={1}>
              <HStack mb={2} flexWrap="wrap">
                <Heading size="md">{counterpartName}</Heading>
                <Badge colorScheme={getStatusColor(booking.status)}>
                  {booking.status.toUpperCase()}
                </Badge>
              </HStack>
              <Text color="gray.600" mb={2}>{booking.subject_name}</Text>
              <VStack align="start" spacing={1}>
                <HStack>
                  <Icon as={CalendarIcon} boxSize={4} />
                  <Text fontSize="sm">{booking.booking_date}</Text>
                </HStack>
                <HStack>
                  <Icon as={ClockIcon} boxSize={4} />
                  <Text fontSize="sm">
                    {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                  </Text>
                </HStack>
                <HStack>
                  <Icon as={MapPinIcon} boxSize={4} />
                  <Text fontSize="sm">{locationLabel}</Text>
                </HStack>
                <Text fontSize="sm" color="gray.500">{detailLabel}</Text>
                {booking.session_type === 'online' && booking.meeting_link && (
                  <HStack spacing={3} flexWrap="wrap">
                    <Button
                      as="a"
                      href={booking.meeting_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      colorScheme="brand"
                      size="xs"
                    >
                      Join
                    </Button>
                    <Text fontSize="sm" color="blue.600" wordBreak="break-all">
                      {booking.meeting_link}
                    </Text>
                  </HStack>
                )}
                <Text fontSize="sm" color="gray.500">£{bookingAmount.toFixed(2)}</Text>
                {existingReview && (
                  <Box mt={2} p={3} bg="gray.50" borderRadius="md" w="full">
                    <Text fontSize="sm" fontWeight="bold">
                      Your Review: {Number(existingReview.rating || 0).toFixed(1)}/5
                    </Text>
                    {existingReview.title && (
                      <Text fontSize="sm" color="gray.700">{existingReview.title}</Text>
                    )}
                    {existingReview.comment && (
                      <Text fontSize="sm" color="gray.600">{existingReview.comment}</Text>
                    )}
                  </Box>
                )}
              </VStack>
            </Box>

            <VStack align="stretch">
              {user?.role !== 'tutor' && booking.status === 'pending' && (
                <Button
                  colorScheme="brand"
                  size="sm"
                  onClick={() => handleConfirmPayment(booking.id)}
                  isDisabled={booking.payment_status === 'completed'}
                >
                  {booking.payment_status === 'completed' ? 'Waiting for Tutor' : 'Confirm Payment'}
                </Button>
              )}
              {user?.role === 'tutor' && booking.status === 'pending' && booking.payment_status === 'completed' && (
                <>
                  <Button colorScheme="brand" size="sm" onClick={() => openDecisionModal(booking, 'confirmed')}>
                    Accept
                  </Button>
                  <Button variant="outline" colorScheme="red" size="sm" onClick={() => openDecisionModal(booking, 'cancelled')}>
                    Decline
                  </Button>
                </>
              )}
              {user?.role === 'tutor' && booking.status === 'confirmed' && (
                <>
                  <Button variant="outline" colorScheme="brand" size="sm" onClick={() => openDecisionModal(booking, 'confirmed')}>
                    Update Session Details
                  </Button>
                  <Button colorScheme="brand" size="sm" onClick={() => handleComplete(booking.id)}>
                    Mark Completed
                  </Button>
                </>
              )}
              {user?.role !== 'tutor' && booking.status === 'completed' && !existingReview && (
                <Button variant="outline" size="sm" onClick={() => openReviewModal(booking)}>
                  Leave Review
                </Button>
              )}
              {user?.role !== 'tutor' && booking.status === 'completed' && existingReview && (
                <>
                  <Button variant="outline" size="sm" onClick={() => openReviewModal(booking)}>
                    Edit Review
                  </Button>
                  <Button variant="ghost" colorScheme="red" size="sm" onClick={() => handleDeleteReview(existingReview.id)}>
                    Delete Review
                  </Button>
                </>
              )}
              {['pending', 'confirmed'].includes(booking.status) && (
                <Button variant="ghost" colorScheme="red" size="sm" onClick={() => handleCancel(booking.id)}>
                  Cancel
                </Button>
              )}
            </VStack>
          </HStack>
        </CardBody>
      </Card>
    );
  };

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.lg">
        <VStack spacing={6} align="stretch">
          <Heading size="xl">{user?.role === 'tutor' ? 'Tutor Bookings' : 'My Bookings'}</Heading>

          {loading ? (
            <Text color="gray.600">Loading bookings...</Text>
          ) : (
            <Tabs variant="enclosed" colorScheme="brand">
              <TabList>
                <Tab>Upcoming</Tab>
                <Tab>History</Tab>
              </TabList>

              <TabPanels>
                <TabPanel px={0}>
                  <VStack spacing={4}>
                    {upcomingBookings.length > 0 ? upcomingBookings.map(renderBooking) : (
                      <Text color="gray.500">No upcoming bookings.</Text>
                    )}
                  </VStack>
                </TabPanel>

                <TabPanel px={0}>
                  <VStack spacing={4}>
                    {historyBookings.length > 0 ? historyBookings.map(renderBooking) : (
                      <Text color="gray.500">No past bookings yet.</Text>
                    )}
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          )}
        </VStack>
      </Container>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{activeReview?.id ? 'Update Your Review' : 'Leave a Review'}</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Rating</FormLabel>
                <Select value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}>
                  {[5, 4, 3, 2, 1].map((value) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </Select>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Title</FormLabel>
                <Input value={reviewForm.title} onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })} />
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Comment</FormLabel>
                <Textarea value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} />
              </FormControl>

              {['teaching_quality', 'communication', 'punctuality', 'value_for_money'].map((field) => (
                <FormControl key={field}>
                  <FormLabel textTransform="capitalize">{field.replaceAll('_', ' ')}</FormLabel>
                  <Select value={reviewForm[field]} onChange={(e) => setReviewForm({ ...reviewForm, [field]: e.target.value })}>
                    {[5, 4, 3, 2, 1].map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </Select>
                </FormControl>
              ))}

              <Button colorScheme="brand" w="full" onClick={submitReview}>
                {activeReview?.id ? 'Update Review' : 'Submit Review'}
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal isOpen={isDecisionOpen} onClose={onDecisionClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{decisionForm.status === 'confirmed' ? 'Accept Booking' : 'Decline Booking'}</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <VStack spacing={4}>
              {decisionForm.status === 'confirmed' && activeBooking?.session_type === 'online' && (
                <>
                  <FormControl isRequired>
                    <FormLabel>Platform</FormLabel>
                    <RadioGroup
                      value={decisionForm.meeting_platform}
                      onChange={(value) => setDecisionForm({ ...decisionForm, meeting_platform: value })}
                    >
                      <VStack align="start">
                        <Radio value="google-meet">Google Meet</Radio>
                        <Radio value="zoom">Zoom</Radio>
                      </VStack>
                    </RadioGroup>
                  </FormControl>
                  <FormControl isRequired>
                    <FormLabel>Meeting Link</FormLabel>
                    <Input
                      value={decisionForm.meeting_link}
                      onChange={(e) => setDecisionForm({ ...decisionForm, meeting_link: e.target.value })}
                      placeholder="https://meet.google.com/... or Zoom link"
                    />
                  </FormControl>
                </>
              )}

              {decisionForm.status === 'confirmed' && activeBooking?.session_type === 'in-person' && (
                <FormControl isRequired>
                  <FormLabel>Session Address</FormLabel>
                  <Textarea
                    value={decisionForm.location_address}
                    onChange={(e) => setDecisionForm({ ...decisionForm, location_address: e.target.value })}
                    placeholder="Enter the full in-person session address"
                  />
                </FormControl>
              )}

              {decisionForm.status === 'cancelled' && (
                <FormControl>
                  <FormLabel>Reason</FormLabel>
                  <Textarea
                    value={decisionForm.cancellation_reason}
                    onChange={(e) => setDecisionForm({ ...decisionForm, cancellation_reason: e.target.value })}
                    placeholder="Why are you declining this booking?"
                  />
                </FormControl>
              )}

              <Button colorScheme="brand" w="full" onClick={submitDecision}>
                Submit
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
