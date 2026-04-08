import React, { useEffect, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Spinner,
  Stat,
  StatLabel,
  StatNumber,
  Text,
  VStack,
  Wrap,
  WrapItem,
  useColorModeValue,
} from '@chakra-ui/react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpenIcon, CalendarIcon, PoundSterlingIcon, StarIcon, UsersIcon } from 'lucide-react';
import { dashboardAPI } from '../services/api';

const formatStatValue = (value) => {
  if (value === null || value === undefined) {
    return '0';
  }

  if (typeof value === 'number' && !Number.isInteger(value)) {
    return value.toFixed(1);
  }

  return String(value);
};

const formatDateLabel = (dateValue, timeValue) => {
  if (!dateValue) {
    return 'Date not available';
  }

  const date = new Date(dateValue);
  const dateLabel = Number.isNaN(date.getTime())
    ? dateValue
    : date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

  return timeValue ? `${dateLabel}, ${timeValue}` : dateLabel;
};

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');
  const mutedText = useColorModeValue('gray.600', 'gray.400');
  const subtleBg = useColorModeValue('gray.50', 'gray.700');

  const [stats, setStats] = useState(null);
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      navigate('/login');
      return;
    }

    const loadDashboard = async () => {
      setLoading(true);
      setError('');

      try {
        const [statsResponse, upcomingResponse, activityResponse] = await Promise.all([
          dashboardAPI.getStats(),
          dashboardAPI.getUpcomingBookings(),
          dashboardAPI.getRecentActivity(5)
        ]);

        setStats(statsResponse?.data || {});
        setUpcomingBookings(upcomingResponse?.data?.bookings || []);
        setActivities(activityResponse?.data?.activities || []);
      } catch (loadError) {
        setError(loadError.message || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [authLoading, navigate, user]);

  if (authLoading || loading) {
    return (
      <Box bg="gray.50" minH="100vh" py={8}>
        <Container maxW="container.xl">
          <VStack spacing={4} py={16}>
            <Spinner size="xl" color="brand.500" />
            <Text color={mutedText}>Loading dashboard...</Text>
          </VStack>
        </Container>
      </Box>
    );
  }

  const role = stats?.role || user?.role || 'student';
  const tutorSubjects = stats?.subjects || [];
  const statCards =
    role === 'tutor'
      ? [
          {
            label: 'Total Students',
            value: stats?.total_students ?? 0,
            icon: UsersIcon,
            color: 'brand.500'
          },
          {
            label: 'Upcoming Sessions',
            value: stats?.upcoming_bookings ?? 0,
            icon: CalendarIcon,
            color: 'green.500'
          },
          {
            label: 'Hours Taught',
            value: stats?.total_hours ?? 0,
            icon: BookOpenIcon,
            color: 'blue.500'
          },
          {
            label: 'Average Rating',
            value: stats?.rating_avg ?? 0,
            icon: StarIcon,
            color: 'yellow.500'
          }
        ]
      : [
          {
            label: 'Sessions Completed',
            value: stats?.total_sessions ?? 0,
            icon: BookOpenIcon,
            color: 'brand.500'
          },
          {
            label: 'Upcoming Sessions',
            value: stats?.upcoming_bookings ?? 0,
            icon: CalendarIcon,
            color: 'green.500'
          },
          {
            label: 'Total Spent',
            value: `£${formatStatValue(Number(stats?.total_spent ?? 0))}`,
            icon: PoundSterlingIcon,
            color: 'orange.500'
          },
          {
            label: 'Account Role',
            value: role.charAt(0).toUpperCase() + role.slice(1),
            icon: UsersIcon,
            color: 'purple.500'
          }
        ];

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.xl">
        <VStack spacing={8} align="stretch">
          <Box>
            <Heading size="lg">Welcome back, {user?.name || 'User'}!</Heading>
            <Text color={mutedText}>
              {role === 'tutor' ? "Here's an overview of your teaching activity" : "Here's your learning progress"}
            </Text>
          </Box>

          {error && (
            <Alert status="error" borderRadius="lg">
              <AlertIcon />
              {error}
            </Alert>
          )}

          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
            {statCards.map((stat) => (
              <Card key={stat.label} bg={bgColor} borderRadius="xl" boxShadow="md">
                <CardBody>
                  <HStack justify="space-between">
                    <Box>
                      <Stat>
                        <StatLabel color="gray.500">{stat.label}</StatLabel>
                        <StatNumber fontSize="3xl">{stat.value}</StatNumber>
                      </Stat>
                    </Box>
                    <Box p={3} bg={`${stat.color}10`} borderRadius="lg" color={stat.color}>
                      <Icon as={stat.icon} boxSize={6} />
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
                <VStack spacing={3} align="stretch">
                  {upcomingBookings.length > 0 ? (
                    upcomingBookings.map((booking) => (
                      <Box key={booking.id} p={4} bg={subtleBg} borderRadius="lg" w="full">
                        <HStack justify="space-between" align="flex-start">
                          <Box>
                            <Text fontWeight="bold">
                              {booking.subject_name} with {role === 'tutor' ? booking.student_name : booking.tutor_name}
                            </Text>
                            <Text fontSize="sm" color={mutedText}>
                              {formatDateLabel(booking.booking_date, booking.start_time)}
                            </Text>
                            <Text fontSize="sm" color={mutedText}>
                              {booking.session_type === 'in-person' ? 'In person' : 'Online'}
                            </Text>
                          </Box>
                          <Button size="sm" colorScheme="brand" onClick={() => navigate('/bookings')}>
                            View
                          </Button>
                        </HStack>
                      </Box>
                    ))
                  ) : (
                    <Text color={mutedText}>No upcoming sessions yet.</Text>
                  )}
                </VStack>
                <Button
                  mt={4}
                  w="full"
                  variant="outline"
                  onClick={() => navigate(role === 'tutor' ? '/bookings' : '/search')}
                >
                  {role === 'tutor' ? 'View All Bookings' : 'Find More Tutors'}
                </Button>
              </CardBody>
            </Card>

            <Card bg={bgColor} borderRadius="xl" boxShadow="md">
              <CardBody>
                <Heading size="md" mb={4}>{role === 'tutor' ? 'Subjects You Teach' : 'Recent Activity'}</Heading>
                {role === 'tutor' ? (
                  <VStack spacing={4} align="stretch">
                    {tutorSubjects.length > 0 ? (
                      <Wrap spacing={3}>
                        {tutorSubjects.map((subject) => (
                          <WrapItem key={subject.id}>
                            <Badge colorScheme="brand" variant="subtle" px={3} py={2} borderRadius="full">
                              {subject.name}
                              {subject.rate ? ` • £${Number(subject.rate).toFixed(0)}/hr` : ''}
                              {subject.experience_years ? ` • ${subject.experience_years} yrs` : ''}
                            </Badge>
                          </WrapItem>
                        ))}
                      </Wrap>
                    ) : (
                      <Text color={mutedText}>No subjects added yet.</Text>
                    )}
                    <Button variant="outline" onClick={() => navigate('/profile')}>
                      Manage Tutor Profile
                    </Button>
                  </VStack>
                ) : (
                  <VStack spacing={3} align="stretch">
                    {activities.length > 0 ? (
                      activities.map((activity, index) => (
                        <Box key={`${activity.booking_id || activity.date}-${index}`} w="full">
                          <Text fontWeight="500">{activity.title}</Text>
                          <Text fontSize="sm" color="gray.500">
                            {formatDateLabel(activity.date)}{activity.status ? ` • ${activity.status}` : ''}
                          </Text>
                        </Box>
                      ))
                    ) : (
                      <Text color={mutedText}>No recent activity yet.</Text>
                    )}
                  </VStack>
                )}
              </CardBody>
            </Card>
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
