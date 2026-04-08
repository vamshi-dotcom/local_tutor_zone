import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Container,
  FormControl,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputRightElement,
  Link,
  Radio,
  RadioGroup,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  VStack,
  useColorModeValue,
  useToast,
} from '@chakra-ui/react';
import { useNavigate, Link as RouterLink, useSearchParams } from 'react-router-dom';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { searchAPI } from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const toast = useToast();

  const [showPassword, setShowPassword] = useState(false);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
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
    headline: '',
    bio: '',
    experience_years: '',
    hourly_rate: '',
    primary_subject_id: ''
  });

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const response = await searchAPI.getSubjects();
        setSubjects(response?.data?.subjects || []);
      } catch (error) {
        setSubjects([]);
      }
    };

    loadSubjects();
  }, []);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleRoleChange = (value) => {
    setFormData({ ...formData, role: value });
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
        isClosable: true
      });
      navigate('/dashboard');
    } catch (err) {
      toast({
        title: 'Error',
        description: err.message || 'Failed to create account. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={12}>
      <Container maxW="container.md">
        <Box bg={useColorModeValue('white', 'gray.800')} borderRadius="xl" boxShadow="lg" p={8}>
          <VStack spacing={6}>
            <Heading size="xl">Create Account</Heading>
            <Text color="gray.600">Join Local Tutor Zone today</Text>

            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Full Name</FormLabel>
                  <Input value={formData.name} onChange={handleChange('name')} placeholder="Enter your full name" size="lg" />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Email Address</FormLabel>
                  <Input type="email" value={formData.email} onChange={handleChange('email')} placeholder="Enter your email" size="lg" />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Password</FormLabel>
                  <InputGroup size="lg">
                    <Input type={showPassword ? 'text' : 'password'} value={formData.password} onChange={handleChange('password')} placeholder="Create a password" />
                    <InputRightElement>
                      <Button variant="ghost" size="sm" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                      </Button>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>I am a</FormLabel>
                  <RadioGroup value={formData.role} onChange={handleRoleChange}>
                    <Stack direction="row" spacing={4}>
                      <Radio value="student">Student</Radio>
                      <Radio value="tutor">Tutor</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                  <FormControl isRequired>
                    <FormLabel>Phone Number</FormLabel>
                    <Input value={formData.phone} onChange={handleChange('phone')} placeholder="+44 7123 456789" size="lg" />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Postcode</FormLabel>
                    <Input value={formData.postcode} onChange={handleChange('postcode')} placeholder="SW1A 1AA" size="lg" />
                  </FormControl>
                </SimpleGrid>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                  <FormControl isRequired>
                    <FormLabel>City</FormLabel>
                    <Input value={formData.city} onChange={handleChange('city')} placeholder="London" size="lg" />
                  </FormControl>

                  <FormControl>
                    <FormLabel>County / State</FormLabel>
                    <Input value={formData.state} onChange={handleChange('state')} placeholder="Greater London" size="lg" />
                  </FormControl>
                </SimpleGrid>

                <FormControl isRequired>
                  <FormLabel>Country</FormLabel>
                  <Input value={formData.country} onChange={handleChange('country')} placeholder="United Kingdom" size="lg" />
                </FormControl>

                {formData.role === 'tutor' && (
                  <>
                    <Box w="full" pt={2}>
                      <Heading size="sm">Tutor Details</Heading>
                      <Text fontSize="sm" color="gray.600" mt={1}>
                        These fields are shown in tutor search and profile pages.
                      </Text>
                    </Box>

                    <FormControl isRequired>
                      <FormLabel>Professional Headline</FormLabel>
                      <Input
                        value={formData.headline}
                        onChange={handleChange('headline')}
                        placeholder="GCSE Maths Tutor with 6 Years Experience"
                        size="lg"
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Primary Subject</FormLabel>
                      <Select
                        placeholder="Select your main subject"
                        value={formData.primary_subject_id}
                        onChange={handleChange('primary_subject_id')}
                        size="lg"
                      >
                        {subjects.map((subject) => (
                          <option key={subject.id} value={subject.id}>
                            {subject.name}
                          </option>
                        ))}
                      </Select>
                    </FormControl>

                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                      <FormControl isRequired>
                        <FormLabel>Experience (Years)</FormLabel>
                        <Input
                          type="number"
                          min="0"
                          value={formData.experience_years}
                          onChange={handleChange('experience_years')}
                          placeholder="6"
                          size="lg"
                        />
                      </FormControl>

                      <FormControl isRequired>
                        <FormLabel>Hourly Rate (£)</FormLabel>
                        <Input
                          type="number"
                          min="1"
                          value={formData.hourly_rate}
                          onChange={handleChange('hourly_rate')}
                          placeholder="25"
                          size="lg"
                        />
                      </FormControl>
                    </SimpleGrid>

                    <FormControl isRequired>
                      <FormLabel>Bio</FormLabel>
                      <Textarea
                        value={formData.bio}
                        onChange={handleChange('bio')}
                        placeholder="Describe your teaching style, qualifications, and the students you help."
                        rows={5}
                      />
                    </FormControl>
                  </>
                )}

                <Button type="submit" colorScheme="brand" size="lg" width="full" isLoading={loading}>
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
