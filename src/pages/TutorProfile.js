import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  Avatar,
  Badge,
  Icon,
  SimpleGrid,
  Divider,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  List,
  ListItem,
  ListIcon,
  Grid,
  GridItem,
  useColorModeValue,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Progress,
  Flex,
  Wrap,
  WrapItem,
} from '@chakra-ui/react';
import {
  MapPinIcon,
  StarIcon,
  CalendarIcon,
  BookOpenIcon,
  AwardIcon,
  ClockIcon,
  UsersIcon,
  CheckCircleIcon,
  MessageSquareIcon,
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

const tutorData = {
  1: {
    id: 1,
    name: 'Anjali Sharma',
    subject: 'Mathematics',
    rating: 4.9,
    reviews: 128,
    price: 20,
    location: 'London',
    experience: '8 years',
    qualifications: 'M.Sc Mathematics, B.Ed',
    about: 'Experienced mathematics tutor with 8+ years of teaching experience. I specialize in making complex mathematical concepts easy to understand. My teaching approach focuses on building strong fundamentals and problem-solving skills.',
    availability: [
      { day: 'Monday', slots: ['9:00 AM - 12:00 PM', '2:00 PM - 5:00 PM'] },
      { day: 'Wednesday', slots: ['9:00 AM - 12:00 PM', '2:00 PM - 5:00 PM'] },
      { day: 'Friday', slots: ['9:00 AM - 12:00 PM', '2:00 PM - 5:00 PM'] },
    ],
    reviews_list: [
      {
        id: 1,
        user: 'Rahul Reddy',
        rating: 5,
        comment: 'Excellent tutor! Anjali ma\'am helped me understand complex calculus concepts easily.',
        date: '2024-02-15',
      },
      {
        id: 2,
        user: 'Priya Patel',
        rating: 4.8,
        comment: 'Very patient and knowledgeable. Highly recommended for mathematics.',
        date: '2024-02-10',
      },
    ],
    subjects_taught: ['Algebra', 'Calculus', 'Geometry', 'Trigonometry'],
    education: [
      'M.Sc Mathematics - Andhra University',
      'B.Ed - Acharya Nagarjuna University',
    ],
    achievements: [
      'Top Rated Tutor 2023',
      'Best Mathematics Educator Award',
    ],
  },
};

export default function TutorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tutor = tutorData[id];
  const bgColor = useColorModeValue('white', 'gray.800');

  if (!tutor) {
    return (
      <Container maxW="container.xl" py={12}>
        <Alert status="error">
          <AlertIcon />
          <AlertTitle>Tutor not found</AlertTitle>
          <AlertDescription>Please check the tutor ID and try again.</AlertDescription>
        </Alert>
      </Container>
    );
  }

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.xl">
        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8}>
          {/* Main Content */}
          <GridItem>
            <VStack spacing={6} align="stretch">
              {/* Profile Header */}
              <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md">
                <Flex direction={{ base: 'column', md: 'row' }} align="center" gap={6}>
                  <Avatar
                    size="2xl"
                    name={tutor.name}
                    bg="brand.500"
                    color="white"
                  />
                  <Box flex={1} textAlign={{ base: 'center', md: 'left' }}>
                    <Heading size="xl">{tutor.name}</Heading>
                    <HStack spacing={2} mt={2} justify={{ base: 'center', md: 'start' }}>
                      <Badge colorScheme="brand" fontSize="md">
                        {tutor.subject}
                      </Badge>
                      <HStack spacing={1}>
                        <Icon as={StarIcon} size={16} color="yellow.500" />
                        <Text fontWeight="bold">{tutor.rating}</Text>
                        <Text color="gray.600">({tutor.reviews} reviews)</Text>
                      </HStack>
                    </HStack>
                    <HStack spacing={4} mt={3} justify={{ base: 'center', md: 'start' }}>
                      <HStack>
                        <Icon as={MapPinIcon} size={16} color="gray.500" />
                        <Text color="gray.600">{tutor.location}</Text>
                      </HStack>
                      <HStack>
                        <Text fontSize="xl" fontWeight="bold" color="brand.500">
                          £{tutor.price}/hr
                        </Text>
                      </HStack>
                    </HStack>
                  </Box>
                  <Button
                    size="lg"
                    colorScheme="brand"
                    onClick={() => navigate(`/book/${tutor.id}`)}
                  >
                    Book Session
                  </Button>
                </Flex>
              </Box>

              {/* Tabs */}
              <Box bg={bgColor} borderRadius="xl" boxShadow="md">
                <Tabs variant="enclosed" colorScheme="brand">
                  <TabList px={4} pt={4}>
                    <Tab>About</Tab>
                    <Tab>Availability</Tab>
                    <Tab>Reviews</Tab>
                    <Tab>Qualifications</Tab>
                  </TabList>

                  <TabPanels p={6}>
                    <TabPanel>
                      <VStack align="stretch" spacing={4}>
                        <Heading size="md">About Me</Heading>
                        <Text color="gray.600">{tutor.about}</Text>
                      </VStack>
                    </TabPanel>

                    <TabPanel>
                      <VStack align="stretch" spacing={4}>
                        <Heading size="md">Weekly Availability</Heading>
                        {tutor.availability.map((slot) => (
                          <Box key={slot.day}>
                            <Text fontWeight="bold" mb={2}>{slot.day}</Text>
                            <Wrap spacing={2}>
                              {slot.slots.map((time) => (
                                <WrapItem key={time}>
                                  <Badge colorScheme="green" variant="subtle" px={3} py={1}>
                                    {time}
                                  </Badge>
                                </WrapItem>
                              ))}
                            </Wrap>
                          </Box>
                        ))}
                      </VStack>
                    </TabPanel>

                    <TabPanel>
                      <VStack align="stretch" spacing={6}>
                        {tutor.reviews_list.map((review) => (
                          <Box key={review.id}>
                            <Flex justify="space-between" mb={2}>
                              <HStack>
                                <Avatar size="sm" name={review.user} />
                                <Text fontWeight="bold">{review.user}</Text>
                              </HStack>
                              <HStack>
                                <Icon as={StarIcon} size={14} color="yellow.500" />
                                <Text>{review.rating}</Text>
                              </HStack>
                            </Flex>
                            <Text color="gray.600" mb={1}>{review.comment}</Text>
                            <Text fontSize="sm" color="gray.500">{review.date}</Text>
                            <Divider mt={4} />
                          </Box>
                        ))}
                      </VStack>
                    </TabPanel>

                    <TabPanel>
                      <VStack align="stretch" spacing={6}>
                        <Box>
                          <Heading size="md" mb={3}>Education</Heading>
                          <List spacing={2}>
                            {tutor.education.map((edu) => (
                              <ListItem key={edu}>
                                <ListIcon as={CheckCircleIcon} color="green.500" />
                                {edu}
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                        <Box>
                          <Heading size="md" mb={3}>Subjects Taught</Heading>
                          <Wrap spacing={2}>
                            {tutor.subjects_taught.map((subject) => (
                              <WrapItem key={subject}>
                                <Badge colorScheme="brand" px={3} py={1}>
                                  {subject}
                                </Badge>
                              </WrapItem>
                            ))}
                          </Wrap>
                        </Box>
                        <Box>
                          <Heading size="md" mb={3}>Achievements</Heading>
                          <List spacing={2}>
                            {tutor.achievements.map((achievement) => (
                              <ListItem key={achievement}>
                                <ListIcon as={AwardIcon} color="yellow.500" />
                                {achievement}
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      </VStack>
                    </TabPanel>
                  </TabPanels>
                </Tabs>
              </Box>
            </VStack>
          </GridItem>

          {/* Sidebar */}
          <GridItem>
            <VStack spacing={6}>
              <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md" w="full">
                <Heading size="md" mb={4}>Session Details</Heading>
                <VStack align="stretch" spacing={3}>
                  <HStack justify="space-between">
                    <Text color="gray.600">Hourly Rate</Text>
                    <Text fontSize="xl" fontWeight="bold" color="brand.500">
                      £{tutor.price}
                    </Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="gray.600">Experience</Text>
                    <Text fontWeight="500">{tutor.experience}</Text>
                  </HStack>
                  <HStack justify="space-between">
                    <Text color="gray.600">Response Time</Text>
                    <Text fontWeight="500">Within 2 hours</Text>
                  </HStack>
                  <Divider />
                  <Button colorScheme="brand" size="lg" onClick={() => navigate(`/book/${tutor.id}`)}>
                    Book a Session
                  </Button>
                  <Button variant="outline" leftIcon={<MessageSquareIcon size={18} />}>
                    Send Message
                  </Button>
                </VStack>
              </Box>

              <Box bg={bgColor} borderRadius="xl" p={6} boxShadow="md" w="full">
                <Heading size="md" mb={4}>Why Choose This Tutor?</Heading>
                <VStack align="stretch" spacing={3}>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>Verified Credentials</Text>
                  </HStack>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>100% Satisfaction Guarantee</Text>
                  </HStack>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>Flexible Scheduling</Text>
                  </HStack>
                  <HStack>
                    <Icon as={CheckCircleIcon} color="green.500" />
                    <Text>Money-back Guarantee</Text>
                  </HStack>
                </VStack>
              </Box>
            </VStack>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
