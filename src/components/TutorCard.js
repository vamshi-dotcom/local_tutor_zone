import React from 'react';
import {
  Card,
  CardBody,
  HStack,
  VStack,
  Text,
  Avatar,
  Badge,
  Icon,
  Button,
  Wrap,
  WrapItem,
  useColorModeValue,
} from '@chakra-ui/react';
import { StarIcon, MapPinIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TutorCard({ tutor }) {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');
  const locationLabel = [tutor.city, tutor.state || tutor.country].filter(Boolean).join(', ') || 'Location unavailable';
  const rating = Number(tutor.rating_avg || 0).toFixed(1);
  const reviewCount = tutor.rating_count || 0;
  const subjectRates = tutor.subject_rates
    ? tutor.subject_rates
        .split('||')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => {
          const [name, rate] = item.split('::');
          return {
            name: name?.trim() || 'Subject',
            rate: Number(rate || 0)
          };
        })
    : [];
  const fallbackSubjects = tutor.subjects
    ? tutor.subjects.split(',').map((item) => item.trim()).filter(Boolean)
    : [];
  const visibleSubjects = subjectRates.length
    ? subjectRates
    : fallbackSubjects.map((name) => ({
        name,
        rate: Number(tutor.starting_rate ?? tutor.hourly_rate ?? 0)
      }));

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
                  {rating}
                </Text>
                <Text fontSize="sm" color="gray.500">
                  ({reviewCount})
                </Text>
              </HStack>
            </HStack>

            <Wrap>
              {visibleSubjects.length > 0 ? visibleSubjects.map((subject) => (
                <WrapItem key={`${tutor.id}-${subject.name}`}>
                  <Badge colorScheme="brand">
                    {subject.name} - £{subject.rate}/hr
                  </Badge>
                </WrapItem>
              )) : (
                <WrapItem>
                  <Badge colorScheme="brand">Tutor</Badge>
                </WrapItem>
              )}
            </Wrap>

            {tutor.headline && (
              <Text fontSize="sm" color="gray.600" noOfLines={2}>
                {tutor.headline}
              </Text>
            )}

            <HStack spacing={2}>
              <Icon as={MapPinIcon} size={14} color="gray.500" />
              <Text fontSize="sm" color="gray.600">
                {locationLabel}
              </Text>
            </HStack>

            <Text fontSize="sm" fontWeight="bold" color="brand.500">
              From £{Number(tutor.starting_rate ?? tutor.hourly_rate ?? 0)}/hr
            </Text>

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
