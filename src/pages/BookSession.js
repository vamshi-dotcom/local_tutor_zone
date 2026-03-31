import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Radio,
  RadioGroup,
  Stack,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Divider,
  Grid,
  GridItem,
  useColorModeValue,
  Card,
  CardBody,
  Icon,
} from '@chakra-ui/react';
import { useParams, useNavigate } from 'react-router-dom';
import { CalendarIcon, ClockIcon, CheckCircleIcon } from 'lucide-react';

const tutorDetails = {
  1: {
    name: 'Anjali Sharma',
    subject: 'Mathematics',
    price: 20,
    rating: 4.9,
  },
};

export default function BookSession() {
  const { tutorId } = useParams();
  const navigate = useNavigate();
  const tutor = tutorDetails[tutorId];
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: 1,
    sessionType: 'in-person',
    notes: '',
    paymentMethod: 'card',
  });
  const [step, setStep] = useState(1);
  const bgColor = useColorModeValue('white', 'gray.800');

  const totalPrice = tutor.price * formData.duration;

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Submit booking
      console.log('Booking submitted:', formData);
      navigate('/bookings');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  if (!tutor) {
    return (
      <Container maxW="container.xl" py={12}>
        <Alert status="error">
          <AlertIcon />
          <AlertTitle>Tutor not found</AlertTitle>
          <AlertDescription>Please go back and try again.</AlertDescription>
        </Alert>
      </Container>
    );
  }

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.lg">
        <Grid templateColumns={{ base: '1fr', lg: '3fr 2fr' }} gap={8}>
          {/* Booking Form */}
          <GridItem>
            <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md">
              <Heading size="lg" mb={2}>Book a Session</Heading>
              <Text color="gray.600" mb={6}>
                Fill in the details to schedule your session with {tutor.name}
              </Text>

              {/* Progress Steps */}
              <HStack spacing={4} mb={8}>
                {[1, 2, 3].map((num) => (
                  <Box
                    key={num}
                    flex={1}
                    textAlign="center"
                    position="relative"
                  >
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
                    <Text
                      fontSize="sm"
                      mt={2}
                      color={step >= num ? 'brand.500' : 'gray.500'}
                    >
                      {num === 1 && 'Schedule'}
                      {num === 2 && 'Details'}
                      {num === 3 && 'Payment'}
                    </Text>
                    {num < 3 && (
                      <Box
                        position="absolute"
                        top="20px"
                        left="calc(50% + 20px)"
                        right="-50%"
                        h="2px"
                        bg={step > num ? 'brand.500' : 'gray.200'}
                      />
                    )}
                  </Box>
                ))}
              </HStack>

              <form>
                {step === 1 && (
                  <VStack spacing={6}>
                    <FormControl isRequired>
                      <FormLabel>Select Date</FormLabel>
                      <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Select Time</FormLabel>
                      <Select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        placeholder="Choose a time slot"
                      >
                        <option value="09:00">09:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                      </Select>
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Duration (hours)</FormLabel>
                      <NumberInput
                        min={1}
                        max={4}
                        value={formData.duration}
                        onChange={(value) => setFormData({ ...formData, duration: parseInt(value) })}
                      >
                        <NumberInputField />
                        <NumberInputStepper>
                          <NumberIncrementStepper />
                          <NumberDecrementStepper />
                        </NumberInputStepper>
                      </NumberInput>
                    </FormControl>
                  </VStack>
                )}

                {step === 2 && (
                  <VStack spacing={6}>
                    <FormControl isRequired>
                      <FormLabel>Session Type</FormLabel>
                      <RadioGroup
                        value={formData.sessionType}
                        onChange={(value) => setFormData({ ...formData, sessionType: value })}
                      >
                        <Stack direction="row" spacing={4}>
                          <Radio value="in-person">In-Person</Radio>
                          <Radio value="online">Online</Radio>
                        </Stack>
                      </RadioGroup>
                    </FormControl>

                    <FormControl>
                      <FormLabel>Additional Notes (Optional)</FormLabel>
                      <Textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Any specific topics or requirements you'd like to discuss?"
                        rows={4}
                      />
                    </FormControl>
                  </VStack>
                )}

                {step === 3 && (
                  <VStack spacing={6}>
                    <FormControl isRequired>
                      <FormLabel>Payment Method</FormLabel>
                      <RadioGroup
                        value={formData.paymentMethod}
                        onChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                      >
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
                        <AlertTitle>Secure Payment</AlertTitle>
                        <AlertDescription>
                          Your payment information is encrypted and secure. You will be charged
                          only after the session is confirmed.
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
                  <Button
                    colorScheme="brand"
                    onClick={handleNext}
                    size="lg"
                    flex={1}
                  >
                    {step === 3 ? 'Confirm Booking' : 'Continue'}
                  </Button>
                </HStack>
              </form>
            </Box>
          </GridItem>

          {/* Order Summary */}
          <GridItem>
            <Box position="sticky" top="80px">
              <Card bg={bgColor} borderRadius="xl" boxShadow="md">
                <CardBody>
                  <Heading size="md" mb={4}>Booking Summary</Heading>
                  <VStack align="stretch" spacing={3}>
                    <HStack justify="space-between">
                      <Text color="gray.600">Tutor</Text>
                      <Text fontWeight="bold">{tutor.name}</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text color="gray.600">Subject</Text>
                      <Text>{tutor.subject}</Text>
                    </HStack>
                    <Divider />
                    <HStack justify="space-between">
                      <Text color="gray.600">Rate</Text>
                      <Text>£{tutor.price}/hour</Text>
                    </HStack>
                    <HStack justify="space-between">
                      <Text color="gray.600">Duration</Text>
                      <Text>{formData.duration} hour(s)</Text>
                    </HStack>
                    {formData.date && (
                      <HStack justify="space-between">
                        <Text color="gray.600">Date</Text>
                        <Text>{formData.date}</Text>
                      </HStack>
                    )}
                    {formData.time && (
                      <HStack justify="space-between">
                        <Text color="gray.600">Time</Text>
                        <Text>{formData.time}</Text>
                      </HStack>
                    )}
                    <Divider />
                    <HStack justify="space-between" fontSize="xl" fontWeight="bold">
                      <Text>Total</Text>
                      <Text color="brand.500">£{totalPrice}</Text>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>

              <Box mt={4} p={4} bg="brand.50" borderRadius="lg">
                <HStack>
                  <Icon as={CheckCircleIcon} color="brand.500" />
                  <Text fontSize="sm" color="brand.700">
                    Free cancellation up to 24 hours before the session
                  </Text>
                </HStack>
              </Box>
            </Box>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
