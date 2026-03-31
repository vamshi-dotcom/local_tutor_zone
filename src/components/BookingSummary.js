import React from 'react';
import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Divider,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { CalendarIcon, ClockIcon, UserIcon } from 'lucide-react';

export default function BookingSummary({ bookingDetails, tutor }) {
  const bgColor = useColorModeValue('white', 'gray.800');

  return (
    <Card bg={bgColor} borderRadius="xl" boxShadow="md" position="sticky" top="80px">
      <CardBody>
        <VStack spacing={4} align="stretch">
          <Text fontSize="lg" fontWeight="bold">Booking Summary</Text>

          <HStack justify="space-between">
            <HStack>
              <Icon as={UserIcon} size={16} color="gray.500" />
              <Text color="gray.600">Tutor</Text>
            </HStack>
            <Text fontWeight="500">{tutor?.name}</Text>
          </HStack>

          <HStack justify="space-between">
            <HStack>
              <Icon as={CalendarIcon} size={16} color="gray.500" />
              <Text color="gray.600">Date</Text>
            </HStack>
            <Text>{bookingDetails?.date || 'Not selected'}</Text>
          </HStack>

          <HStack justify="space-between">
            <HStack>
              <Icon as={ClockIcon} size={16} color="gray.500" />
              <Text color="gray.600">Time</Text>
            </HStack>
            <Text>{bookingDetails?.time || 'Not selected'}</Text>
          </HStack>

          <HStack justify="space-between">
            <HStack>
              <Icon as={ClockIcon} size={16} color="gray.500" />
              <Text color="gray.600">Duration</Text>
            </HStack>
            <Text>{bookingDetails?.duration || 1} hour(s)</Text>
          </HStack>

          <Divider />

          <HStack justify="space-between">
            <Text fontWeight="bold">Total Amount</Text>
            <Text fontSize="xl" fontWeight="bold" color="brand.500">
              £{tutor?.price * (bookingDetails?.duration || 1)}
            </Text>
          </HStack>

          <Box
            bg="brand.50"
            p={3}
            borderRadius="md"
            mt={2}
          >
            <Text fontSize="sm" color="brand.700">
              Free cancellation up to 24 hours before session
            </Text>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
}
