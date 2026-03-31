import React from 'react';
import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Link,
  Heading,
  Icon,
  HStack,
  Divider,
} from '@chakra-ui/react';
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
} from 'lucide-react';

export default function Footer() {
  return (
    <Box bg="gray.800" color="gray.200" pt={12} pb={6}>
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={8}>
          <Stack spacing={3}>
            <Heading size="md" color="white">Local Tutor Zone</Heading>
            <Text fontSize="sm">
              Connecting students with qualified tutors across the UK for
              personalized learning experiences.
            </Text>
            <HStack spacing={4} pt={2}>
              <Link href="#" isExternal>
                <Icon as={FacebookIcon} boxSize={5} />
              </Link>
              <Link href="#" isExternal>
                <Icon as={TwitterIcon} boxSize={5} />
              </Link>
              <Link href="#" isExternal>
                <Icon as={InstagramIcon} boxSize={5} />
              </Link>
            </HStack>
          </Stack>

          <Stack spacing={3}>
            <Heading size="sm" color="white">Quick Links</Heading>
            <Link href="/">Home</Link>
            <Link href="/search">Find Tutors</Link>
            <Link href="/how-it-works">How It Works</Link>
          </Stack>

          <Stack spacing={3}>
            <Heading size="sm" color="white">For Tutors</Heading>
            <Link href="/register?role=tutor">Become a Tutor</Link>
            <Link href="/how-it-works">Resources</Link>
          </Stack>

          <Stack spacing={3}>
            <Heading size="sm" color="white">Contact Us</Heading>
            <HStack>
              <Icon as={MailIcon} />
              <Text fontSize="sm">support@localtutorzone.com</Text>
            </HStack>
            <HStack>
              <Icon as={PhoneIcon} />
              <Text fontSize="sm">+44 20 7946 0958</Text>
            </HStack>
            <HStack align="start">
              <Icon as={MapPinIcon} />
              <Text fontSize="sm">London, England, United Kingdom</Text>
            </HStack>
          </Stack>
        </SimpleGrid>

        <Divider my={6} borderColor="gray.700" />

        <Text textAlign="center" fontSize="sm">
          &copy; {new Date().getFullYear()} Local Tutor Zone. All rights reserved.
        </Text>
      </Container>
    </Box>
  );
}
