import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Avatar,
  useToast,
  useColorModeValue,
  Divider,
  SimpleGrid,
} from '@chakra-ui/react';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();
  const bgColor = useColorModeValue('white', 'gray.800');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    city: user?.city || '',
    state: user?.state || '',
    country: user?.country || 'United Kingdom',
    postcode: user?.postcode || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await updateProfile({
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        postcode: formData.postcode,
      });

      toast({
        title: 'Profile Updated',
        description: 'Your profile has been successfully updated.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Update Failed',
        description: error.message || 'Could not update your profile.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.md">
        <Box bg={bgColor} borderRadius="xl" p={8} boxShadow="md">
          <VStack spacing={6} align="stretch">
            <Heading size="lg">Profile Settings</Heading>
            <Divider />

            <VStack spacing={4} align="center">
              <Avatar size="2xl" name={formData.name} bg="brand.500" color="white" />
              <Button size="sm" variant="outline">Change Photo</Button>
            </VStack>

            <form onSubmit={handleSubmit}>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel>Full Name</FormLabel>
                  <Input
                    value={formData.name}
                    onChange={handleChange('name')}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Email Address</FormLabel>
                  <Input type="email" value={formData.email} isReadOnly />
                </FormControl>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                  <FormControl>
                    <FormLabel>Phone Number</FormLabel>
                    <Input
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      placeholder="+44 7123 456789"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>Postcode</FormLabel>
                    <Input
                      value={formData.postcode}
                      onChange={handleChange('postcode')}
                      placeholder="SW1A 1AA"
                    />
                  </FormControl>
                </SimpleGrid>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                  <FormControl>
                    <FormLabel>City</FormLabel>
                    <Input
                      value={formData.city}
                      onChange={handleChange('city')}
                      placeholder="London"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>County / State</FormLabel>
                    <Input
                      value={formData.state}
                      onChange={handleChange('state')}
                      placeholder="Greater London"
                    />
                  </FormControl>
                </SimpleGrid>

                <FormControl>
                  <FormLabel>Country</FormLabel>
                  <Input
                    value={formData.country}
                    onChange={handleChange('country')}
                    placeholder="United Kingdom"
                  />
                </FormControl>

                <Button type="submit" colorScheme="brand" size="lg" w="full" isLoading={loading}>
                  Save Changes
                </Button>
              </VStack>
            </form>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
