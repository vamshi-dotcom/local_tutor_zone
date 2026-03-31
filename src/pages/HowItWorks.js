import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Icon,
  useColorModeValue,
  Badge,
} from '@chakra-ui/react';
import {
  SearchIcon,
  UserPlusIcon,
  CalendarIcon,
  StarIcon,
  MessageSquareIcon,
  ShieldIcon,
} from 'lucide-react';

export default function HowItWorks() {
  const cardBg = useColorModeValue('white', 'gray.800');

  const steps = [
    {
      icon: UserPlusIcon,
      title: 'Create Account',
      description: 'Sign up as a student or tutor to get started',
      color: 'brand.500',
    },
    {
      icon: SearchIcon,
      title: 'Find Your Match',
      description: 'Search for tutors based on subject, location, and availability',
      color: 'green.500',
    },
    {
      icon: CalendarIcon,
      title: 'Book a Session',
      description: 'Schedule a session at a time that works for you',
      color: 'purple.500',
    },
    {
      icon: StarIcon,
      title: 'Learn & Grow',
      description: 'Attend your session and start improving',
      color: 'yellow.500',
    },
    {
      icon: MessageSquareIcon,
      title: 'Share Feedback',
      description: 'Rate your tutor and help others make informed decisions',
      color: 'blue.500',
    },
    {
      icon: ShieldIcon,
      title: 'Stay Safe',
      description: 'All payments are secure and your data is protected',
      color: 'red.500',
    },
  ];

  return (
    <Box bg="gray.50" minH="100vh" py={12}>
      <Container maxW="container.xl">
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Badge colorScheme="brand" fontSize="md" px={4} py={2} borderRadius="full">
              Simple Process
            </Badge>
            <Heading size="xl">How Local Tutor Zone Works</Heading>
            <Text color="gray.600" fontSize="lg" maxW="2xl">
              Get started in just a few simple steps and find the perfect tutor for your needs
            </Text>
          </VStack>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
            {steps.map((step, index) => (
              <Box
                key={index}
                bg={cardBg}
                p={6}
                borderRadius="xl"
                boxShadow="md"
                textAlign="center"
                position="relative"
              >
                <Box
                  position="absolute"
                  top={-3}
                  left={6}
                  bg={step.color}
                  color="white"
                  borderRadius="full"
                  w={8}
                  h={8}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  fontWeight="bold"
                >
                  {index + 1}
                </Box>
                <Box
                  p={3}
                  bg={`${step.color}10`}
                  borderRadius="lg"
                  color={step.color}
                  display="inline-block"
                  mb={4}
                >
                  <Icon as={step.icon} size={32} />
                </Box>
                <Heading size="md" mb={2}>{step.title}</Heading>
                <Text color="gray.600">{step.description}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
