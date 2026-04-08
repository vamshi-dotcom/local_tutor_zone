import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Divider,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Heading,
  HStack,
  Input,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Text,
  Textarea,
  VStack,
  useColorModeValue,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { bookingAPI, tutorAPI } from '../services/api';

const getDayName = (dateValue) => {
  if (!dateValue) {
    return '';
  }

  return new Date(dateValue).toLocaleDateString('en-US', { weekday: 'long' });
};

const to12Hour = (timeValue) => {
  if (!timeValue) {
    return '';
  }

  const [hours, minutes] = timeValue.split(':');
  const hour = Number(hours);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const normalizedHour = hour % 12 || 12;
  return `${normalizedHour}:${minutes} ${suffix}`;
};

const normalizeTimeForApi = (timeValue) => {
  if (!timeValue) {
    return '';
  }

  return timeValue.slice(0, 5);
};

const getDurationHours = (startTime, endTime) => {
  if (!startTime || !endTime) {
    return 0;
  }

  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);
  return ((endHour * 60 + endMinute) - (startHour * 60 + startMinute)) / 60;
};

export default function BookSession() {
  const { tutorId } = useParams();
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');

  const [tutor, setTutor] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [formData, setFormData] = useState({
    subject_id: '',
    booking_date: '',
    slot_id: '',
    session_type: 'in-person',
    notes: '',
    payment_method: 'card'
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadTutorData = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await tutorAPI.getTutorById(tutorId);
        setTutor(response?.data?.tutor || null);
        setSubjects(response?.data?.subjects || []);
        setAvailability(response?.data?.availability || []);
      } catch (loadError) {
        setError(loadError.message || 'Failed to load tutor details.');
      } finally {
        setLoading(false);
      }
    };

    loadTutorData();
  }, [tutorId]);

  const availableSlots = useMemo(() => {
    const selectedDay = getDayName(formData.booking_date);
    if (!selectedDay) {
      return [];
    }

    return availability.filter((slot) => slot.day_of_week === selectedDay);
  }, [availability, formData.booking_date]);

  const selectedSlot = availableSlots.find((slot) => String(slot.id) === String(formData.slot_id));
  const selectedSubject = subjects.find((subject) => String(subject.id) === String(formData.subject_id));
  const hourlyRate = Number(selectedSubject?.rate ?? tutor?.starting_rate ?? tutor?.hourly_rate ?? 0);
  const totalPrice = selectedSlot ? hourlyRate * getDurationHours(selectedSlot.start_time, selectedSlot.end_time) : 0;

  const handleNext = async () => {
    setError('');

    if (step === 1) {
      if (!formData.subject_id || !formData.booking_date || !formData.slot_id) {
        setError('Please select a subject, date, and time slot.');
        return;
      }
    }

    if (step < 3) {
      setStep(step + 1);
      return;
    }

    if (!selectedSlot) {
      setError('Please select a valid time slot.');
      return;
    }

    setSubmitting(true);

    try {
      const startTime = normalizeTimeForApi(selectedSlot.start_time);
      const endTime = normalizeTimeForApi(selectedSlot.end_time);

      const availabilityResponse = await bookingAPI.checkAvailability({
        tutor_id: tutor.id,
        date: formData.booking_date,
        start_time: startTime,
        end_time: endTime
      });

      if (!availabilityResponse?.data?.isAvailable) {
        setError('This slot is no longer available. Please choose another time.');
        setSubmitting(false);
        return;
      }

      const bookingResponse = await bookingAPI.createBooking({
        tutor_id: tutor.id,
        subject_id: Number(formData.subject_id),
        booking_date: formData.booking_date,
        start_time: startTime,
        end_time: endTime,
        duration_hours: getDurationHours(selectedSlot.start_time, selectedSlot.end_time),
        session_type: formData.session_type,
        notes: formData.notes
      });

      const booking = bookingResponse?.data?.booking;

      await bookingAPI.confirmPayment(booking.id, {
        payment_method: formData.payment_method,
        transaction_id: `TXN-${Date.now()}`
      });

      navigate('/bookings');
    } catch (submitError) {
      setError(submitError.message || 'Failed to create booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  if (loading) {
    return (
      <Container maxW="container.lg" py={12}>
        <Text color="gray.600">Loading booking details...</Text>
      </Container>
    );
  }

  if (error && !tutor) {
    return (
      <Container maxW="container.lg" py={12}>
        <Alert status="error">
          <AlertIcon />
          <AlertTitle>Tutor not found</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </Container>
    );
  }

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.lg">
        <Grid templateColumns={{ base: '1fr', lg: '3fr 2fr' }} gap={8}>
          <GridItem>
            <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md">
              <Heading size="lg" mb={2}>Book a Session</Heading>
              <Text color="gray.600" mb={6}>
                Fill in the details to schedule your session with {tutor?.name}
              </Text>

              {error && (
                <Alert status="error" borderRadius="lg" mb={6}>
                  <AlertIcon />
                  {error}
                </Alert>
              )}

              <HStack spacing={4} mb={8}>
                {[1, 2, 3].map((num) => (
                  <Box key={num} flex={1} textAlign="center" position="relative">
                    <Box
                      w="40px"
                      h="40px"
                      mx="auto"
                      borderRadius="full"
                      bg={step >= num ? 'brand.500' : 'gray.200'}
                      color={step >= num ? 'white' : 'gray.600'}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      fontWeight="bold"
                    >
                      {num}
                    </Box>
                    <Text fontSize="sm" mt={2} color={step >= num ? 'brand.500' : 'gray.500'}>
                      {num === 1 && 'Schedule'}
                      {num === 2 && 'Details'}
                      {num === 3 && 'Payment'}
                    </Text>
                  </Box>
                ))}
              </HStack>

              {step === 1 && (
                <VStack spacing={6}>
                  <FormControl isRequired>
                    <FormLabel>Subject</FormLabel>
                    <Select
                      placeholder="Choose a subject"
                      value={formData.subject_id}
                      onChange={(e) => setFormData({ ...formData, subject_id: e.target.value })}
                    >
                      {subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.name}
                        </option>
                      ))}
                    </Select>
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Select Date</FormLabel>
                    <Input
                      type="date"
                      value={formData.booking_date}
                      onChange={(e) => setFormData({ ...formData, booking_date: e.target.value, slot_id: '' })}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Available Time Slots</FormLabel>
                    <Select
                      placeholder={formData.booking_date ? 'Choose a time slot' : 'Select a date first'}
                      value={formData.slot_id}
                      onChange={(e) => setFormData({ ...formData, slot_id: e.target.value })}
                      isDisabled={!formData.booking_date}
                    >
                      {availableSlots.map((slot) => (
                        <option key={slot.id} value={slot.id}>
                          {to12Hour(slot.start_time)} - {to12Hour(slot.end_time)}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                </VStack>
              )}

              {step === 2 && (
                <VStack spacing={6}>
                  <FormControl isRequired>
                    <FormLabel>Session Type</FormLabel>
                    <RadioGroup value={formData.session_type} onChange={(value) => setFormData({ ...formData, session_type: value })}>
                      <Stack direction="row" spacing={4}>
                        <Radio value="in-person">In-Person</Radio>
                        <Radio value="online">Online</Radio>
                      </Stack>
                    </RadioGroup>
                  </FormControl>

                  <FormControl>
                    <FormLabel>Additional Notes</FormLabel>
                    <Textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Any specific topics or learning goals for this session?"
                      rows={4}
                    />
                  </FormControl>
                </VStack>
              )}

              {step === 3 && (
                <VStack spacing={6}>
                  <FormControl isRequired>
                    <FormLabel>Payment Method</FormLabel>
                    <RadioGroup value={formData.payment_method} onChange={(value) => setFormData({ ...formData, payment_method: value })}>
                      <Stack spacing={3}>
                        <Radio value="card">Credit/Debit Card</Radio>
                        <Radio value="upi">UPI</Radio>
                        <Radio value="netbanking">Net Banking</Radio>
                      </Stack>
                    </RadioGroup>
                  </FormControl>

                  <Alert status="info" borderRadius="md">
                    <AlertIcon />
                    <Box>
                      <AlertTitle>Tutor Approval Required</AlertTitle>
                      <AlertDescription>
                        After payment, your booking will stay pending until the tutor accepts or declines it.
                      </AlertDescription>
                    </Box>
                  </Alert>
                </VStack>
              )}

              <HStack spacing={4} mt={8}>
                {step > 1 && (
                  <Button onClick={handleBack} variant="outline" size="lg">
                    Back
                  </Button>
                )}
                <Button colorScheme="brand" onClick={handleNext} size="lg" flex={1} isLoading={submitting}>
                  {step === 3 ? 'Confirm Booking' : 'Continue'}
                </Button>
              </HStack>
            </Box>
          </GridItem>

          <GridItem>
            <Box position="sticky" top="80px">
              <Card bg={bgColor} borderRadius="xl" boxShadow="md">
                <CardBody>
                  <Heading size="md" mb={4}>Booking Summary</Heading>
                  <VStack align="stretch" spacing={3}>
                    <HStack justify="space-between">
                      <Text color="gray.600">Tutor</Text>
                      <Text fontWeight="bold">{tutor?.name}</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text color="gray.600">Rate</Text>
                      <Text>£{hourlyRate.toFixed(2)}/hour</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text color="gray.600">Date</Text>
                      <Text>{formData.booking_date || 'Not selected'}</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text color="gray.600">Time</Text>
                      <Text>
                        {selectedSlot ? `${to12Hour(selectedSlot.start_time)} - ${to12Hour(selectedSlot.end_time)}` : 'Not selected'}
                      </Text>
                    </HStack>
                    <Divider />
                    <HStack justify="space-between" fontSize="xl" fontWeight="bold">
                      <Text>Total</Text>
                      <Text color="brand.500">£{totalPrice.toFixed(2)}</Text>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>
            </Box>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
