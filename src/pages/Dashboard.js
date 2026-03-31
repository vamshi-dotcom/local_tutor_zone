import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Card,
  CardBody,
  VStack,
  HStack,
  Button,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpenIcon, CalendarIcon, StarIcon, UsersIcon } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');

  const stats = [
    {
      label: 'Sessions Completed',
      value: '12',
      icon: BookOpenIcon,
      color: 'brand.500',
    },
    {
      label: 'Upcoming Sessions',
      value: '3',
      icon: CalendarIcon,
      color: 'green.500',
    },
    {
      label: 'Average Rating',
      value: '4.8',
      icon: StarIcon,
      color: 'yellow.500',
    },
    {
      label: 'Total Tutors',
      value: '5',
      icon: UsersIcon,
      color: 'purple.500',
    },
  ];

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.xl">
        <VStack spacing={8} align="stretch">
          <Box>
            <Heading size="lg">Welcome back, {user?.name || 'Student'}!</Heading>
            <Text color="gray.600">Here's your learning progress</Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
            {stats.map((stat, index) => (
              <Card key={index} bg={bgColor} borderRadius="xl" boxShadow="md">
                <CardBody>
                  <HStack justify="space-between">
                    <Box>
                      <Stat>
                        <StatLabel color="gray.500">{stat.label}</StatLabel>
                        <StatNumber fontSize="3xl">{stat.value}</StatNumber>
                      </Stat>
                    </Box>
                    <Box
                      p={3}
                      bg={`${stat.color}10`}
                      borderRadius="lg"
                      color={stat.color}
                    >
                      <Icon as={stat.icon} size={24} />
                    </Box>
                  </HStack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>

          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
            <Card bg={bgColor} borderRadius="xl" boxShadow="md">
              <CardBody>
                <Heading size="md" mb={4}>Upcoming Sessions</Heading>
                <VStack spacing={3}>
                  <Box
                    p={4}
                    bg="gray.50"
                    borderRadius="lg"
                    w="full"
                    _hover={{ bg: 'gray.100' }}
                  >
                    <HStack justify="space-between">
                      <Box>
                        <Text fontWeight="bold">Mathematics with Anjali Sharma</Text>
                        <Text fontSize="sm" color="gray.600">Today, 2:00 PM</Text>
                      </Box>
                      <Button size="sm" colorScheme="brand">Join</Button>
                    </HStack>
                  </Box>
                  <Box
                    p={4}
                    bg="gray.50"
                    borderRadius="lg"
                    w="full"
                    _hover={{ bg: 'gray.100' }}
                  >
                    <HStack justify="space-between">
                      <Box>
                        <Text fontWeight="bold">Physics with Rahul Verma</Text>
                        <Text fontSize="sm" color="gray.600">Tomorrow, 4:00 PM</Text>
                      </Box>
                      <Button size="sm" colorScheme="brand">Join</Button>
                    </HStack>
                  </Box>
                </VStack>
                <Button mt={4} w="full" variant="outline" onClick={() => navigate('/search')}>
                  Find More Tutors
                </Button>
              </CardBody>
            </Card>

            <Card bg={bgColor} borderRadius="xl" boxShadow="md">
              <CardBody>
                <Heading size="md" mb={4}>Recent Activity</Heading>
                <VStack spacing={3}>
                  <Box w="full">
                    <Text fontWeight="500">Completed session with Anjali Sharma</Text>
                    <Text fontSize="sm" color="gray.500">Yesterday</Text>
                  </Box>
                  <Box w="full">
                    <Text fontWeight="500">Booked session with Rahul Verma</Text>
                    <Text fontSize="sm" color="gray.500">2 days ago</Text>
                  </Box>
                  <Box w="full">
                    <Text fontWeight="500">Left review for Priya Patel</Text>
                    <Text fontSize="sm" color="gray.500">3 days ago</Text>
                  </Box>
                </VStack>
              </CardBody>
            </Card>
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
