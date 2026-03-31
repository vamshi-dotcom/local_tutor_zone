import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Stack,
  VStack,
  HStack,
  SimpleGrid,
  Icon,
  Image,
  useColorModeValue,
  Badge,
  Avatar,
  AvatarGroup,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Flex,
  Grid,
  GridItem,
} from '@chakra-ui/react';
import {
  SearchIcon,
  CalendarIcon,
  StarIcon,
  ShieldIcon,
  MapPinIcon,
  UsersIcon,
  BookOpenIcon,
  ClockIcon,
  ArrowRightIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const bgGradient = useColorModeValue(
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  );

  const features = [
    {
      icon: SearchIcon,
      title: 'Smart Search',
      description: 'Find tutors by subject, location, and availability',
      color: 'brand.500',
    },
    {
      icon: MapPinIcon,
      title: 'Local Focus',
      description: 'Connect with tutors in cities across the UK',
      color: 'green.500',
    },
    {
      icon: StarIcon,
      title: 'Verified Reviews',
      description: 'Read authentic reviews from real students',
      color: 'yellow.500',
    },
    {
      icon: CalendarIcon,
      title: 'Easy Booking',
      description: 'Schedule sessions with just a few clicks',
      color: 'purple.500',
    },
    {
      icon: ShieldIcon,
      title: 'Secure Payments',
      description: 'Safe and protected payment system',
      color: 'blue.500',
    },
    {
      icon: ClockIcon,
      title: 'Flexible Timing',
      description: 'Book sessions that fit your schedule',
      color: 'orange.500',
    },
  ];

  const tutors = [
    {
      name: 'Anjali Sharma',
      subject: 'Mathematics',
      rating: 4.9,
      reviews: 128,
      price: '£20/hr',
      location: 'London',
      avatar: 'A',
    },
    {
      name: 'Rahul Verma',
      subject: 'Physics',
      rating: 4.8,
      reviews: 95,
      price: '£24/hr',
      location: 'Manchester',
      avatar: 'R',
    },
    {
      name: 'Priya Patel',
      subject: 'Chemistry',
      rating: 5.0,
      reviews: 156,
      price: '£22/hr',
      location: 'Birmingham',
      avatar: 'P',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        bg={bgGradient}
        color="white"
        py={{ base: 20, md: 28 }}
        position="relative"
        overflow="hidden"
      >
        <Container maxW="container.xl">
          <Grid
            templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
            gap={12}
            alignItems="center"
          >
            <GridItem>
              <VStack align="start" spacing={6}>
                <Badge
                  bg="whiteAlpha.300"
                  color="white"
                  px={4}
                  py={2}
                  borderRadius="full"
                  fontSize="sm"
                >
                  🎓 Trusted by 10,000+ Students
                </Badge>
                <Heading
                  as="h1"
                  size="2xl"
                  fontWeight="bold"
                  lineHeight="1.2"
                >
                  Find Your Perfect
                  <Text as="span" color="yellow.300"> Local Tutor</Text>
                </Heading>
                <Text fontSize="xl" opacity={0.9}>
                  Connect with qualified tutors across the UK for personalized
                  one-on-one learning experiences
                </Text>
                <HStack spacing={4}>
                  <Button
                    size="lg"
                    bg="white"
                    color="brand.500"
                    _hover={{ bg: 'gray.100' }}
                    rightIcon={<ArrowRightIcon size={20} />}
                    onClick={() => navigate('/search')}
                  >
                    Find a Tutor
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    borderColor="white"
                    _hover={{ bg: 'whiteAlpha.200' }}
                    onClick={() => navigate('/register?role=tutor')}
                  >
                    Become a Tutor
                  </Button>
                </HStack>
                <HStack spacing={4} pt={4}>
                  <AvatarGroup size="md" max={3}>
                    <Avatar name="Student 1" bg="brand.400" />
                    <Avatar name="Student 2" bg="brand.400" />
                    <Avatar name="Student 3" bg="brand.400" />
                  </AvatarGroup>
                  <Text fontSize="sm" opacity={0.8}>
                    Join 500+ active learners today
                  </Text>
                </HStack>
              </VStack>
            </GridItem>
            <GridItem display={{ base: 'none', lg: 'block' }}>
              <Box
                bg="white"
                borderRadius="2xl"
                p={8}
                boxShadow="2xl"
                position="relative"
              >
                <VStack spacing={4}>
                  <HStack spacing={4} w="full">
                    <Icon as={SearchIcon} color="brand.500" />
                    <Text color="gray.800">Search for tutors across the UK</Text>
                  </HStack>
                  <HStack spacing={4} w="full">
                    <Icon as={BookOpenIcon} color="brand.500" />
                    <Text color="gray.800">Select subject and schedule</Text>
                  </HStack>
                  <HStack spacing={4} w="full">
                    <Icon as={CalendarIcon} color="brand.500" />
                    <Text color="gray.800">Book your first session</Text>
                  </HStack>
                  <HStack spacing={4} w="full">
                    <Icon as={StarIcon} color="brand.500" />
                    <Text color="gray.800">Start learning and improving</Text>
                  </HStack>
                </VStack>
              </Box>
            </GridItem>
          </Grid>
        </Container>
        {/* Decorative Elements */}
        <Box
          position="absolute"
          bottom={0}
          left={0}
          right={0}
          height="100px"
          bg="gray.50"
          transform="skewY(-3deg)"
          transformOrigin="top left"
        />
      </Box>

      {/* Features Section */}
      <Container maxW="container.xl" py={20}>
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Badge colorScheme="brand" fontSize="md" px={4} py={2} borderRadius="full">
              Why Choose Us
            </Badge>
            <Heading size="xl">Everything You Need to Succeed</Heading>
            <Text color="gray.600" fontSize="lg" maxW="2xl">
              We provide all the tools and features you need to find the perfect tutor
              and achieve your academic goals
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {features.map((feature, index) => (
              <Box
                key={index}
                p={8}
                bg="white"
                borderRadius="xl"
                boxShadow="lg"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-8px)', boxShadow: 'xl' }}
              >
                <VStack align="start" spacing={4}>
                  <Box
                    p={3}
                    bg={`${feature.color}10`}
                    borderRadius="lg"
                    color={feature.color}
                  >
                    <Icon as={feature.icon} size={24} />
                  </Box>
                  <Heading size="md">{feature.title}</Heading>
                  <Text color="gray.600">{feature.description}</Text>
                </VStack>
              </Box>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>

      {/* Stats Section */}
      <Box bg="gray.100" py={16}>
        <Container maxW="container.xl">
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={8}>
            <Stat textAlign="center">
              <StatNumber fontSize="4xl" fontWeight="bold" color="brand.500">
                500+
              </StatNumber>
              <StatLabel>Active Tutors</StatLabel>
              <StatHelpText>Qualified educators</StatHelpText>
            </Stat>
            <Stat textAlign="center">
              <StatNumber fontSize="4xl" fontWeight="bold" color="brand.500">
                10,000+
              </StatNumber>
              <StatLabel>Students</StatLabel>
              <StatHelpText>Happy learners</StatHelpText>
            </Stat>
            <Stat textAlign="center">
              <StatNumber fontSize="4xl" fontWeight="bold" color="brand.500">
                4.9
              </StatNumber>
              <StatLabel>Average Rating</StatLabel>
              <StatHelpText>Out of 5 stars</StatHelpText>
            </Stat>
            <Stat textAlign="center">
              <StatNumber fontSize="4xl" fontWeight="bold" color="brand.500">
                50+
              </StatNumber>
              <StatLabel>Subjects</StatLabel>
              <StatHelpText>To choose from</StatHelpText>
            </Stat>
          </SimpleGrid>
        </Container>
      </Box>

      {/* Featured Tutors */}
      <Container maxW="container.xl" py={20}>
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Badge colorScheme="brand" fontSize="md" px={4} py={2} borderRadius="full">
              Top Tutors
            </Badge>
            <Heading size="xl">Meet Our Expert Tutors</Heading>
            <Text color="gray.600" fontSize="lg" maxW="2xl">
              Learn from the best educators across the UK who are passionate about teaching
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {tutors.map((tutor, index) => (
              <Box
                key={index}
                bg="white"
                borderRadius="xl"
                overflow="hidden"
                boxShadow="lg"
                transition="all 0.3s"
                _hover={{ transform: 'translateY(-8px)', boxShadow: 'xl' }}
              >
                <Box p={6}>
                  <Flex align="center" mb={4}>
                    <Avatar
                      size="lg"
                      name={tutor.name}
                      bg="brand.500"
                      color="white"
                      mr={4}
                    />
                    <Box>
                      <Heading size="md">{tutor.name}</Heading>
                      <Text color="gray.600">{tutor.subject}</Text>
                    </Box>
                  </Flex>
                  <VStack align="start" spacing={2} mb={4}>
                    <HStack>
                      <Icon as={MapPinIcon} size={16} color="gray.500" />
                      <Text fontSize="sm" color="gray.600">{tutor.location}</Text>
                    </HStack>
                    <HStack>
                      <Icon as={StarIcon} size={16} color="yellow.500" />
                      <Text fontSize="sm" fontWeight="bold">{tutor.rating}</Text>
                      <Text fontSize="sm" color="gray.600">({tutor.reviews} reviews)</Text>
                    </HStack>
                    <Text fontSize="lg" fontWeight="bold" color="brand.500">
                      {tutor.price}
                    </Text>
                  </VStack>
                  <Button
                    w="full"
                    colorScheme="brand"
                    onClick={() => navigate(`/tutor/${index}`)}
                  >
                    View Profile
                  </Button>
                </Box>
              </Box>
            ))}
          </SimpleGrid>

          <Button
            size="lg"
            variant="outline"
            colorScheme="brand"
            rightIcon={<ArrowRightIcon size={20} />}
            onClick={() => navigate('/search')}
          >
            View All Tutors
          </Button>
        </VStack>
      </Container>

      {/* CTA Section */}
      <Box bg="brand.500" color="white" py={16}>
        <Container maxW="container.xl" textAlign="center">
          <VStack spacing={6}>
            <Heading size="xl">Ready to Start Learning?</Heading>
            <Text fontSize="xl" opacity={0.9} maxW="2xl">
              Join thousands of students who have found their perfect tutor through
              Local Tutor Zone
            </Text>
            <HStack spacing={4}>
              <Button
                size="lg"
                bg="white"
                color="brand.500"
                _hover={{ bg: 'gray.100' }}
                onClick={() => navigate('/register')}
              >
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                borderColor="white"
                _hover={{ bg: 'whiteAlpha.200' }}
                onClick={() => navigate('/search')}
              >
                Browse Tutors
              </Button>
            </HStack>
          </VStack>
        </Container>
      </Box>
    </Box>
  );
}
