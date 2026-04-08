import React, { useEffect, useState } from 'react';
import {
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Select,
  SimpleGrid,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
  VStack,
} from '@chakra-ui/react';
import { useAuth } from '../contexts/AuthContext';
import { searchAPI, tutorAPI } from '../services/api';

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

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
    postcode: user?.postcode || ''
  });
  const [tutorForm, setTutorForm] = useState({
    headline: '',
    bio: '',
    experience_years: 0,
    hourly_rate: 0,
    is_available: true
  });
  const [subjects, setSubjects] = useState([]);
  const [tutorSubjects, setTutorSubjects] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [newSubject, setNewSubject] = useState({ subject_id: '', experience_years: 0, rate: 0 });
  const [newAvailability, setNewAvailability] = useState({ day_of_week: 'Monday', start_time: '09:00', end_time: '10:00' });
  const [loading, setLoading] = useState(false);
  const [tutorLoading, setTutorLoading] = useState(false);

  useEffect(() => {
    const loadTutorData = async () => {
      if (user?.role !== 'tutor') {
        return;
      }

      try {
        const [profileResponse, subjectsResponse] = await Promise.all([
          tutorAPI.getMyTutorProfile(),
          searchAPI.getSubjects()
        ]);

        const tutor = profileResponse?.data?.tutor;
        setTutorForm({
          headline: tutor?.headline || '',
          bio: tutor?.bio || '',
          experience_years: tutor?.experience_years || 0,
          hourly_rate: tutor?.hourly_rate || 0,
          is_available: Boolean(tutor?.is_available)
        });
        setTutorSubjects(profileResponse?.data?.subjects || []);
        setAvailability(profileResponse?.data?.availability || []);
        setSubjects(subjectsResponse?.data?.subjects || []);
      } catch (error) {
        toast({
          title: 'Tutor profile load failed',
          description: error.message || 'Could not load tutor details.',
          status: 'error',
          duration: 3000,
          isClosable: true
        });
      }
    };

    loadTutorData();
  }, [toast, user]);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile({
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        postcode: formData.postcode
      });

      toast({
        title: 'Profile updated',
        description: 'Your account details have been saved.',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (error) {
      toast({
        title: 'Update failed',
        description: error.message || 'Could not update your profile.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTutorProfileSubmit = async (e) => {
    e.preventDefault();
    setTutorLoading(true);

    try {
      await tutorAPI.updateTutorProfile({
        ...tutorForm,
        experience_years: Number(tutorForm.experience_years),
        hourly_rate: Number(tutorForm.hourly_rate)
      });

      toast({
        title: 'Tutor profile updated',
        description: 'Your teaching details have been saved.',
        status: 'success',
        duration: 3000,
        isClosable: true
      });
    } catch (error) {
      toast({
        title: 'Tutor update failed',
        description: error.message || 'Could not update tutor profile.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    } finally {
      setTutorLoading(false);
    }
  };

  const addSubject = async () => {
    try {
      await tutorAPI.addSubject({
        subject_id: Number(newSubject.subject_id),
        experience_years: Number(newSubject.experience_years),
        rate: Number(newSubject.rate)
      });

      const profileResponse = await tutorAPI.getMyTutorProfile();
      setTutorSubjects(profileResponse?.data?.subjects || []);
      setNewSubject({ subject_id: '', experience_years: 0, rate: 0 });
    } catch (error) {
      toast({
        title: 'Subject update failed',
        description: error.message || 'Could not add subject.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const removeSubject = async (subjectId) => {
    try {
      await tutorAPI.removeSubject(subjectId);
      setTutorSubjects((current) => current.filter((subject) => subject.id !== subjectId));
    } catch (error) {
      toast({
        title: 'Subject removal failed',
        description: error.message || 'Could not remove subject.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const addAvailability = async () => {
    try {
      await tutorAPI.addAvailability(newAvailability);
      const availabilityResponse = await tutorAPI.getMyAvailability();
      setAvailability(availabilityResponse?.data?.availability || []);
    } catch (error) {
      toast({
        title: 'Availability update failed',
        description: error.message || 'Could not add availability.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  const removeAvailability = async (availabilityId) => {
    try {
      await tutorAPI.deleteAvailability(availabilityId);
      setAvailability((current) => current.filter((slot) => slot.id !== availabilityId));
    } catch (error) {
      toast({
        title: 'Delete failed',
        description: error.message || 'Could not remove availability.',
        status: 'error',
        duration: 3000,
        isClosable: true
      });
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.lg">
        <VStack spacing={6} align="stretch">
          <Box bg={bgColor} borderRadius="xl" p={8} boxShadow="md">
            <VStack spacing={6} align="stretch">
              <Heading size="lg">Profile Settings</Heading>
              <Divider />

              <VStack spacing={4} align="center">
                <Avatar size="2xl" name={formData.name} bg="brand.500" color="white" />
                <Button size="sm" variant="outline">Change Photo</Button>
              </VStack>

              <form onSubmit={handleProfileSubmit}>
                <VStack spacing={4}>
                  <FormControl>
                    <FormLabel>Full Name</FormLabel>
                    <Input value={formData.name} onChange={handleChange('name')} />
                  </FormControl>

                  <FormControl>
                    <FormLabel>Email Address</FormLabel>
                    <Input type="email" value={formData.email} isReadOnly />
                  </FormControl>

                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                    <FormControl>
                      <FormLabel>Phone Number</FormLabel>
                      <Input value={formData.phone} onChange={handleChange('phone')} />
                    </FormControl>

                    <FormControl>
                      <FormLabel>Postcode</FormLabel>
                      <Input value={formData.postcode} onChange={handleChange('postcode')} />
                    </FormControl>
                  </SimpleGrid>

                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                    <FormControl>
                      <FormLabel>City</FormLabel>
                      <Input value={formData.city} onChange={handleChange('city')} />
                    </FormControl>

                    <FormControl>
                      <FormLabel>County / State</FormLabel>
                      <Input value={formData.state} onChange={handleChange('state')} />
                    </FormControl>
                  </SimpleGrid>

                  <FormControl>
                    <FormLabel>Country</FormLabel>
                    <Input value={formData.country} onChange={handleChange('country')} />
                  </FormControl>

                  <Button type="submit" colorScheme="brand" size="lg" w="full" isLoading={loading}>
                    Save Account Details
                  </Button>
                </VStack>
              </form>
            </VStack>
          </Box>

          {user?.role === 'tutor' && (
            <Box bg={bgColor} borderRadius="xl" p={8} boxShadow="md">
              <VStack spacing={6} align="stretch">
                <Heading size="lg">Tutor Profile</Heading>
                <Divider />

                <form onSubmit={handleTutorProfileSubmit}>
                  <VStack spacing={4}>
                    <FormControl>
                      <FormLabel>Headline</FormLabel>
                      <Input value={tutorForm.headline} onChange={(e) => setTutorForm({ ...tutorForm, headline: e.target.value })} />
                    </FormControl>

                    <FormControl>
                      <FormLabel>Bio</FormLabel>
                      <Textarea value={tutorForm.bio} onChange={(e) => setTutorForm({ ...tutorForm, bio: e.target.value })} rows={5} />
                    </FormControl>

                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="full">
                      <FormControl>
                        <FormLabel>Experience (Years)</FormLabel>
                        <Input type="number" value={tutorForm.experience_years} onChange={(e) => setTutorForm({ ...tutorForm, experience_years: e.target.value })} />
                      </FormControl>

                      <FormControl>
                        <FormLabel>Hourly Rate</FormLabel>
                        <Input type="number" value={tutorForm.hourly_rate} onChange={(e) => setTutorForm({ ...tutorForm, hourly_rate: e.target.value })} />
                      </FormControl>
                    </SimpleGrid>

                    <FormControl>
                      <FormLabel>Availability Status</FormLabel>
                      <Select value={tutorForm.is_available ? 'true' : 'false'} onChange={(e) => setTutorForm({ ...tutorForm, is_available: e.target.value === 'true' })}>
                        <option value="true">Available</option>
                        <option value="false">Unavailable</option>
                      </Select>
                    </FormControl>

                    <Button type="submit" colorScheme="brand" w="full" isLoading={tutorLoading}>
                      Save Tutor Details
                    </Button>
                  </VStack>
                </form>

                <Divider />

                <Box>
                  <Heading size="md" mb={3}>Subjects</Heading>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                    <Select placeholder="Select subject" value={newSubject.subject_id} onChange={(e) => setNewSubject({ ...newSubject, subject_id: e.target.value })}>
                      {subjects.map((subject) => (
                        <option key={subject.id} value={subject.id}>{subject.name}</option>
                      ))}
                    </Select>
                    <Input type="number" placeholder="Experience years" value={newSubject.experience_years} onChange={(e) => setNewSubject({ ...newSubject, experience_years: e.target.value })} />
                    <Input type="number" placeholder="Rate" value={newSubject.rate} onChange={(e) => setNewSubject({ ...newSubject, rate: e.target.value })} />
                  </SimpleGrid>
                  <Button mt={4} colorScheme="brand" onClick={addSubject}>Add Subject</Button>
                  <HStack spacing={2} mt={4} wrap="wrap">
                    {tutorSubjects.map((subject) => (
                    <HStack key={subject.id} spacing={2} borderWidth="1px" borderRadius="full" px={3} py={1}>
                      <Badge colorScheme="brand">{subject.name}</Badge>
                      <Text fontSize="sm" color="gray.600">
                        {subject.experience_years || 0} yrs • £{Number(subject.rate || tutorForm.hourly_rate || 0)}
                      </Text>
                      <Button size="xs" variant="ghost" colorScheme="red" onClick={() => removeSubject(subject.id)}>
                        Remove
                      </Button>
                    </HStack>
                    ))}
                  </HStack>
                </Box>

                <Divider />

                <Box>
                  <Heading size="md" mb={3}>Availability</Heading>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                    <Select value={newAvailability.day_of_week} onChange={(e) => setNewAvailability({ ...newAvailability, day_of_week: e.target.value })}>
                      {weekDays.map((day) => (
                        <option key={day} value={day}>{day}</option>
                      ))}
                    </Select>
                    <Input type="time" value={newAvailability.start_time} onChange={(e) => setNewAvailability({ ...newAvailability, start_time: e.target.value })} />
                    <Input type="time" value={newAvailability.end_time} onChange={(e) => setNewAvailability({ ...newAvailability, end_time: e.target.value })} />
                  </SimpleGrid>
                  <Button mt={4} colorScheme="brand" onClick={addAvailability}>Add Availability</Button>

                  <VStack align="stretch" spacing={3} mt={4}>
                    {availability.map((slot) => (
                      <HStack key={slot.id} justify="space-between" p={3} borderWidth="1px" borderRadius="lg">
                        <Text>{slot.day_of_week} • {slot.start_time} - {slot.end_time}</Text>
                        <Button size="sm" variant="ghost" colorScheme="red" onClick={() => removeAvailability(slot.id)}>
                          Remove
                        </Button>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </VStack>
            </Box>
          )}
        </VStack>
      </Container>
    </Box>
  );
}
