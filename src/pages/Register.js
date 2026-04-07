import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  Radio,
  RadioGroup,
  Stack,
  SimpleGrid,
  useToast,
  useColorModeValue,
  Link,
} from '@chakra-ui/react';
import { useNavigate, Link as RouterLink, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const toast = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    city: '',
    state: '',
    country: 'United Kingdom',
    postcode: '',
    role: searchParams.get('role') || 'student',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(formData);
      toast({
        title: 'Account created!',
        description: 'Welcome to Local Tutor Zone',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/dashboard');
    } catch (err) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to create account. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={12}>
      <Container maxW="md">
        <Box
          bg={useColorModeValue('white', 'gray.800')}
          borderRadius="xl"
          boxShadow="lg"
          p={8}
        >
          <VStack spacing={6}>
            <Heading size="xl">Create Account</Heading>
            <Text color="gray.600">Join Local Tutor Zone today</Text>

            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Full Name</FormLabel>
                  <Input
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Enter your full name"
                    size="lg"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Email Address</FormLabel>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="Enter your email"
                    size="lg"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Password</FormLabel>
                  <InputGroup size="lg">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange('password')}
                      placeholder="Create a password"
                    />
                    <InputRightElement>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                      </Button>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>I am a</FormLabel>
                  <RadioGroup
                    value={formData.role}
                    onChange={(value) => setFormData({ ...formData, role: value })}
                  >
                    <Stack direction="row" spacing={4}>
                      <Radio value="student">Student</Radio>
                      <Radio value="tutor">Tutor</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                  <FormControl>
                    <FormLabel>Phone Number</FormLabel>
                    <Input
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      placeholder="+44 7123 456789"
                      size="lg"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Postcode</FormLabel>
                    <Input
                      value={formData.postcode}
                      onChange={handleChange('postcode')}
                      placeholder="SW1A 1AA"
                      size="lg"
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
                      size="lg"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>County / State</FormLabel>
                    <Input
                      value={formData.state}
                      onChange={handleChange('state')}
                      placeholder="Greater London"
                      size="lg"
                    />
                  </FormControl>
                </SimpleGrid>

                <FormControl isRequired>
                  <FormLabel>Country</FormLabel>
                  <Input
                    value={formData.country}
                    onChange={handleChange('country')}
                    placeholder="United Kingdom"
                    size="lg"
                  />
                </FormControl>

                <Button
                  type="submit"
                  colorScheme="brand"
                  size="lg"
                  width="full"
                  isLoading={loading}
                >
                  Sign Up
                </Button>
              </VStack>
            </form>

            <Text>
              Already have an account?{' '}
              <Link as={RouterLink} to="/login" color="brand.500" fontWeight="bold">
                Sign in
              </Link>
            </Text>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
