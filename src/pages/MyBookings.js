import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Card,
  CardBody,
  VStack,
  HStack,
  Badge,
  Button,
  useColorModeValue,
  Icon,
} from '@chakra-ui/react';
import { CalendarIcon, ClockIcon, MapPinIcon } from 'lucide-react';

export default function MyBookings() {
  const bgColor = useColorModeValue('white', 'gray.800');
  const [activeTab, setActiveTab] = useState(0);

  const upcomingBookings = [
    {
      id: 1,
      tutor: 'Anjali Sharma',
      subject: 'Mathematics',
      date: '2024-04-02',
      time: '2:00 PM',
      duration: '1 hour',
      location: 'Online',
      status: 'confirmed',
    },
    {
      id: 2,
      tutor: 'Rahul Verma',
      subject: 'Physics',
      date: '2024-04-03',
      time: '4:00 PM',
      duration: '1.5 hours',
      location: 'In-person',
      status: 'pending',
    },
  ];

  const pastBookings = [
    {
      id: 3,
      tutor: 'Priya Patel',
      subject: 'Chemistry',
      date: '2024-03-25',
      time: '3:00 PM',
      duration: '1 hour',
      location: 'Online',
      status: 'completed',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'green';
      case 'pending':
        return 'yellow';
      case 'completed':
        return 'blue';
      default:
        return 'gray';
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.lg">
        <VStack spacing={6} align="stretch">
          <Heading size="xl">My Bookings</Heading>

          <Tabs variant="enclosed" colorScheme="brand" onChange={(index) => setActiveTab(index)}>
            <TabList>
              <Tab>Upcoming</Tab>
              <Tab>Past</Tab>
            </TabList>

            <TabPanels>
              <TabPanel px={0}>
                <VStack spacing={4}>
                  {upcomingBookings.map((booking) => (
                    <Card key={booking.id} bg={bgColor} borderRadius="xl" boxShadow="md" w="full">
                      <CardBody>
                        <HStack justify="space-between" align="start" flexWrap="wrap">
                          <Box flex={1}>
                            <HStack mb={2}>
                              <Heading size="md">{booking.tutor}</Heading>
                              <Badge colorScheme={getStatusColor(booking.status)}>
                                {booking.status.toUpperCase()}
                              </Badge>
                            </HStack>
                            <Text color="gray.600" mb={2}>{booking.subject}</Text>
                            <VStack align="start" spacing={1}>
                              <HStack>
                                <Icon as={CalendarIcon} size={16} />
                                <Text fontSize="sm">{booking.date}</Text>
                              </HStack>
                              <HStack>
                                <Icon as={ClockIcon} size={16} />
                                <Text fontSize="sm">{booking.time} ({booking.duration})</Text>
                              </HStack>
                              <HStack>
                                <Icon as={MapPinIcon} size={16} />
                                <Text fontSize="sm">{booking.location}</Text>
                              </HStack>
                            </VStack>
                          </Box>
                          <Button colorScheme="brand" size="sm">
                            {booking.status === 'confirmed' ? 'Join Session' : 'Confirm'}
                          </Button>
                        </HStack>
                      </CardBody>
                    </Card>
                  ))}
                </VStack>
              </TabPanel>

              <TabPanel px={0}>
                <VStack spacing={4}>
                  {pastBookings.map((booking) => (
                    <Card key={booking.id} bg={bgColor} borderRadius="xl" boxShadow="md" w="full">
                      <CardBody>
                        <HStack justify="space-between" align="start">
                          <Box>
                            <Heading size="md">{booking.tutor}</Heading>
                            <Text color="gray.600" mb={2}>{booking.subject}</Text>
                            <Text fontSize="sm">{booking.date} at {booking.time}</Text>
                          </Box>
                          <Button variant="outline" size="sm">
                            Leave Review
                          </Button>
                        </HStack>
                      </CardBody>
                    </Card>
                  ))}
                </VStack>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </VStack>
      </Container>
    </Box>
  );
}
