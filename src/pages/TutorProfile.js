import React, { useEffect, useState } from 'react';
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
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
  SimpleGrid,
  Select,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Textarea,
  Tabs,
  Text,
  VStack,
  Wrap,
  WrapItem,
  useColorModeValue,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import {
  CheckCircleIcon,
  MapPinIcon,
  StarIcon,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { bookingAPI, reviewAPI, tutorAPI } from '../services/api';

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

export default function TutorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const bgColor = useColorModeValue('white', 'gray.800');
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const [tutor, setTutor] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [studentBookings, setStudentBookings] = useState([]);
  const [studentReviews, setStudentReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    comment: '',
    teaching_quality: 5,
    communication: 5,
    punctuality: 5,
    value_for_money: 5
  });

  useEffect(() => {
    const loadTutor = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await tutorAPI.getTutorById(id);
        setTutor(response?.data?.tutor || null);
        setSubjects(response?.data?.subjects || []);
        setAvailability(response?.data?.availability || []);
        setRecentReviews(response?.data?.recentReviews || []);
      } catch (loadError) {
        setError(loadError.message || 'Failed to load tutor profile.');
      } finally {
        setLoading(false);
      }
    };

    loadTutor();
  }, [id]);

  useEffect(() => {
    const loadStudentReviewData = async () => {
      if (!user || user.role !== 'student' || !id) {
        setStudentBookings([]);
        setStudentReviews([]);
        return;
      }

      try {
        const [bookingsResponse, reviewsResponse] = await Promise.all([
          bookingAPI.getUserBookings({ limit: 100 }),
          reviewAPI.getMyReviews({ limit: 100 })
        ]);
        setStudentBookings(bookingsResponse?.data?.bookings || []);
        setStudentReviews(reviewsResponse?.data?.reviews || []);
      } catch (loadError) {
        // Keep tutor page usable even if student review data fails.
      }
    };

    loadStudentReviewData();
  }, [id, user]);

  if (loading) {
    return (
      <Container maxW="container.xl" py={12}>
        <VStack spacing={4}>
          <Spinner size="xl" color="brand.500" />
          <Text color="gray.600">Loading tutor profile...</Text>
        </VStack>
      </Container>
    );
  }

  if (error || !tutor) {
    return (
      <Container maxW="container.xl" py={12}>
        <Alert status="error">
          <AlertIcon />
          <AlertTitle>Tutor not found</AlertTitle>
          <AlertDescription>{error || 'Please check the tutor ID and try again.'}</AlertDescription>
        </Alert>
      </Container>
    );
  }

  const location = [tutor.city, tutor.state, tutor.country].filter(Boolean).join(', ');
  const headline = tutor.headline || 'Local tutor';
  const startingRate = Number(tutor.starting_rate ?? tutor.hourly_rate ?? 0);
  const overallExperience = Number(tutor.experience_years || 0);
  const subjectCount = subjects.length;
  const sortedSubjects = [...subjects].sort((a, b) => Number(a.rate || 0) - Number(b.rate || 0));
  const completedBooking = user?.role === 'student'
    ? studentBookings.find((booking) => Number(booking.tutor_id) === Number(tutor.id) && booking.status === 'completed')
    : null;
  const existingReview = user?.role === 'student'
    ? studentReviews.find((review) => Number(review.tutor_id) === Number(tutor.id))
    : null;

  const openReviewModal = () => {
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

  const reloadStudentReviewData = async () => {
    if (!user || user.role !== 'student') {
      return;
    }

    const [bookingsResponse, reviewsResponse, tutorReviewsResponse, tutorResponse] = await Promise.all([
      bookingAPI.getUserBookings({ limit: 100 }),
      reviewAPI.getMyReviews({ limit: 100 }),
      reviewAPI.getTutorReviews(tutor.id),
      tutorAPI.getTutorById(tutor.id)
    ]);

    setStudentBookings(bookingsResponse?.data?.bookings || []);
    setStudentReviews(reviewsResponse?.data?.reviews || []);
    setRecentReviews(tutorReviewsResponse?.data?.reviews || []);
    setTutor(tutorResponse?.data?.tutor || null);
  };

  const submitReview = async () => {
    if (!completedBooking) {
      return;
    }

    setReviewSubmitting(true);

    try {
      const payload = {
        booking_id: completedBooking.id,
        rating: Number(reviewForm.rating),
        title: reviewForm.title,
        comment: reviewForm.comment,
        teaching_quality: Number(reviewForm.teaching_quality),
        communication: Number(reviewForm.communication),
        punctuality: Number(reviewForm.punctuality),
        value_for_money: Number(reviewForm.value_for_money)
      };

      if (existingReview?.id) {
        await reviewAPI.updateReview(existingReview.id, payload);
      } else {
        await reviewAPI.createReview(payload);
      }

      await reloadStudentReviewData();
      onClose();
      toast({
        title: existingReview?.id ? 'Review updated' : 'Review submitted',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (submitError) {
      toast({
        title: 'Review failed',
        description: submitError.message || 'Could not save review.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } finally {
      setReviewSubmitting(false);
    }
  };

  const deleteReview = async () => {
    if (!existingReview?.id) {
      return;
    }

    try {
      await reviewAPI.deleteReview(existingReview.id);
      await reloadStudentReviewData();
      onClose();
      toast({
        title: 'Review deleted',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (deleteError) {
      toast({
        title: 'Delete failed',
        description: deleteError.message || 'Could not delete review.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.xl">
        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8}>
          <GridItem>
            <VStack spacing={6} align="stretch">
              <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md">
                <Flex direction={{ base: 'column', md: 'row' }} align="center" gap={6}>
                  <Avatar size="2xl" name={tutor.name} bg="brand.500" color="white" />
                  <Box flex={1} textAlign={{ base: 'center', md: 'left' }}>
                    <Heading size="xl">{tutor.name}</Heading>
                    <Text color="gray.600" mt={2}>{headline}</Text>
                    <HStack spacing={2} mt={2} justify={{ base: 'center', md: 'start' }} wrap="wrap">
                      {sortedSubjects.slice(0, 4).map((subject) => (
                        <Badge key={subject.id} colorScheme="brand" fontSize="md">
                          {subject.name} • £{Number(subject.rate ?? startingRate).toFixed(0)}/hr
                        </Badge>
                      ))}
                    </HStack>
                    <HStack spacing={4} mt={3} justify={{ base: 'center', md: 'start' }} wrap="wrap">
                      <HStack>
                        <Icon as={StarIcon} boxSize={4} color="yellow.500" />
                        <Text fontWeight="bold">{Number(tutor.rating_avg || 0).toFixed(1)}</Text>
                        <Text color="gray.600">({tutor.rating_count || 0} reviews)</Text>
                      </HStack>
                      <HStack>
                        <Icon as={MapPinIcon} boxSize={4} color="gray.500" />
                        <Text color="gray.600">{location || 'Location unavailable'}</Text>
                      </HStack>
                      <Text fontSize="xl" fontWeight="bold" color="brand.500">
                        From £{startingRate.toFixed(0)}/hr
                      </Text>
                    </HStack>
                  </Box>
                  <Button size="lg" colorScheme="brand" onClick={() => navigate(`/book/${tutor.id}`)}>
                    Book Session
                  </Button>
                </Flex>
              </Box>

              <Box bg={bgColor} borderRadius="xl" boxShadow="md">
                <Tabs variant="enclosed" colorScheme="brand">
                  <TabList px={4} pt={4}>
                    <Tab>About</Tab>
                    <Tab>Availability</Tab>
                    <Tab>Reviews & Ratings</Tab>
                    <Tab>Subjects</Tab>
                  </TabList>

                  <TabPanels p={6}>
                    <TabPanel>
                      <VStack align="stretch" spacing={4}>
                        <Heading size="md">About Me</Heading>
                        <Text color="gray.600">{tutor.bio || 'No bio available yet.'}</Text>
                        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                          <Box>
                            <Text fontSize="sm" color="gray.500">Headline</Text>
                            <Text fontWeight="medium">{headline}</Text>
                          </Box>
                          <Box>
                            <Text fontSize="sm" color="gray.500">Experience</Text>
                            <Text fontWeight="medium">{overallExperience} years</Text>
                          </Box>
                          <Box>
                            <Text fontSize="sm" color="gray.500">Subjects</Text>
                            <Text fontWeight="medium">{subjectCount || 0}</Text>
                          </Box>
                          <Box>
                            <Text fontSize="sm" color="gray.500">Postcode</Text>
                            <Text fontWeight="medium">{tutor.postcode || 'Not shared'}</Text>
                          </Box>
                        </SimpleGrid>
                      </VStack>
                    </TabPanel>

                    <TabPanel>
                      <VStack align="stretch" spacing={4}>
                        <Heading size="md">Weekly Availability</Heading>
                        {availability.length > 0 ? (
                          availability.map((slot) => (
                            <Box key={slot.id}>
                              <Text fontWeight="bold" mb={2}>{slot.day_of_week}</Text>
                              <Wrap spacing={2}>
                                <WrapItem>
                                  <Badge colorScheme="green" variant="subtle" px={3} py={1}>
                                    {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                                  </Badge>
                                </WrapItem>
                              </Wrap>
                            </Box>
                          ))
                        ) : (
                          <Text color="gray.600">No availability shared yet.</Text>
                        )}
                      </VStack>
                    </TabPanel>

                    <TabPanel>
                      <VStack align="stretch" spacing={6}>
                        <Box>
                          <Heading size="md" mb={2}>Student Reviews & Ratings</Heading>
                          <Text color="gray.600">
                            {Number(tutor.rating_avg || 0).toFixed(1)} average rating from {tutor.rating_count || 0} review{Number(tutor.rating_count || 0) === 1 ? '' : 's'}
                          </Text>
                        </Box>
                        {user?.role === 'student' && (
                          <Box borderWidth="1px" borderColor="gray.100" borderRadius="lg" p={4}>
                            {completedBooking ? (
                              <VStack align="stretch" spacing={3}>
                                <Text fontWeight="bold">
                                  {existingReview ? 'Your review for this tutor' : 'You can review this tutor'}
                                </Text>
                                {existingReview && (
                                  <Text color="gray.600">
                                    Current rating: {Number(existingReview.rating || 0).toFixed(1)}/5
                                  </Text>
                                )}
                                <HStack>
                                  <Button colorScheme="brand" size="sm" onClick={openReviewModal}>
                                    {existingReview ? 'Edit Review' : 'Leave Review'}
                                  </Button>
                                  {existingReview && (
                                    <Button variant="ghost" colorScheme="red" size="sm" onClick={deleteReview}>
                                      Delete Review
                                    </Button>
                                  )}
                                </HStack>
                              </VStack>
                            ) : (
                              <Text color="gray.600">
                                Complete a booking with this tutor to add your rating and comment.
                              </Text>
                            )}
                          </Box>
                        )}
                        {recentReviews.length > 0 ? (
                          recentReviews.map((review) => (
                            <Box key={review.id}>
                              <Flex justify="space-between" mb={2}>
                                <HStack>
                                  <Avatar size="sm" name={review.student_name} />
                                  <Text fontWeight="bold">{review.student_name}</Text>
                                </HStack>
                                <HStack>
                                  <Icon as={StarIcon} boxSize={4} color="yellow.500" />
                                  <Text>{review.rating}</Text>
                                </HStack>
                              </Flex>
                              <Text fontWeight="medium" mb={1}>{review.title}</Text>
                              <Text color="gray.600" mb={1}>{review.comment}</Text>
                              <Text fontSize="sm" color="gray.500">
                                {new Date(review.created_at).toLocaleDateString('en-GB')}
                              </Text>
                              <Divider mt={4} />
                            </Box>
                          ))
                        ) : (
                          <Text color="gray.600">No reviews yet.</Text>
                        )}
                      </VStack>
                    </TabPanel>

                    <TabPanel>
                      <VStack align="stretch" spacing={6}>
                        <Box>
                          <Heading size="md" mb={3}>Subjects Taught</Heading>
                          {sortedSubjects.length > 0 ? (
                            <VStack align="stretch" spacing={3}>
                              {sortedSubjects.map((subject) => (
                                <Box
                                  key={subject.id}
                                  borderWidth="1px"
                                  borderColor="gray.100"
                                  borderRadius="lg"
                                  p={4}
                                >
                                  <HStack justify="space-between" align="start" flexWrap="wrap">
                                    <Box>
                                      <Text fontWeight="bold">{subject.name}</Text>
                                      <Text fontSize="sm" color="gray.500">
                                        {Number(subject.experience_years || overallExperience)} years experience
                                      </Text>
                                    </Box>
                                    <Badge colorScheme="green" fontSize="sm" px={3} py={1}>
                                      £{Number(subject.rate ?? startingRate).toFixed(0)}/hr
                                    </Badge>
                                  </HStack>
                                </Box>
                              ))}
                            </VStack>
                          ) : (
                            <Text color="gray.600">No subjects added yet.</Text>
                          )}
                        </Box>
                      </VStack>
                    </TabPanel>
                  </TabPanels>
                </Tabs>
              </Box>
            </VStack>
          </GridItem>

          <GridItem>
            <VStack spacing={6}>
              <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md" w="full">
                <Heading size="md" mb={4}>Session Details</Heading>
                <VStack align="stretch" spacing={3}>
                  <HStack justify="space-between">
                    <Text color="gray.600">Starting Rate</Text>
                    <Text fontSize="xl" fontWeight="bold" color="brand.500">
                      £{startingRate.toFixed(0)}
                    </Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="gray.600">Experience</Text>
                    <Text fontWeight="500">{overallExperience} years</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="gray.600">Subjects</Text>
                    <Text fontWeight="500">{subjectCount}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="gray.600">Status</Text>
                    <Text fontWeight="500">{tutor.is_available ? 'Available' : 'Unavailable'}</Text>
                  </HStack>
                  <Divider />
                  <Button colorScheme="brand" size="lg" onClick={() => navigate(`/book/${tutor.id}`)}>
                    Book a Session
                  </Button>
                </VStack>
              </Box>

              <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md" w="full">
                <Heading size="md" mb={4}>Why Choose This Tutor?</Heading>
                <VStack align="stretch" spacing={3}>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>Visible on the live tutor directory</Text>
                  </HStack>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>Subject-specific profile</Text>
                  </HStack>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>Flexible scheduling</Text>
                  </HStack>
                </VStack>
              </Box>
            </VStack>
          </GridItem>
        </Grid>
      </Container>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{existingReview?.id ? 'Update Your Review' : 'Leave a Review'}</ModalHeader>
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

              <Button colorScheme="brand" w="full" onClick={submitReview} isLoading={reviewSubmitting}>
                {existingReview?.id ? 'Update Review' : 'Submit Review'}
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
