import React from 'react';
import {
  Box,
  Card,
  CardBody,
  HStack,
  VStack,
  Text,
  Avatar,
  Badge,
  Icon,
  Button,
  useColorModeValue,
} from '@chakra-ui/react';
import { StarIcon, MapPinIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TutorCard({ tutor }) {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');

  return (
    <Card
      bg={bgColor}
      borderRadius="xl"
      overflow="hidden"
      boxShadow="md"
      transition="all 0.3s"
      _hover={{ transform: 'translateY(-4px)', boxShadow: 'xl' }}
    >
      <CardBody p={6}>
        <HStack spacing={4} align="start">
          <Avatar
            size="lg"
            name={tutor.name}
            bg="brand.500"
            color="white"
          />
          <VStack align="start" spacing={2} flex={1}>
            <HStack justify="space-between" w="full">
              <Text fontWeight="bold" fontSize="lg">
                {tutor.name}
              </Text>
              <HStack spacing={1}>
                <Icon as={StarIcon} size={14} color="yellow.500" />
                <Text fontSize="sm" fontWeight="bold">
                  {tutor.rating}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  ({tutor.reviews})
                </Text>
              </HStack>
            </HStack>

            <Badge colorScheme="brand">{tutor.subject}</Badge>

            <HStack spacing={2}>
              <Icon as={MapPinIcon} size={14} color="gray.500" />
              <Text fontSize="sm" color="gray.600">
                {tutor.location}
              </Text>
            </HStack>

            <HStack spacing={2}>
              <Text fontSize="sm" fontWeight="bold" color="brand.500">
                £{tutor.price}/hr
              </Text>
            </HStack>

            <Button
              size="sm"
              colorScheme="brand"
              mt={2}
              onClick={() => navigate(`/tutor/${tutor.id}`)}
            >
              View Profile
            </Button>
          </VStack>
        </HStack>
      </CardBody>
    </Card>
  );
}
