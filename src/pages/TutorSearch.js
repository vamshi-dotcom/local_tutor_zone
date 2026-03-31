import React, { useState } from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Button,
  VStack,
  HStack,
  SimpleGrid,
  Card,
  CardBody,
  Avatar,
  Badge,
  Icon,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Flex,
  Checkbox,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  useColorModeValue,
  Spinner,
} from '@chakra-ui/react';
import {
  SearchIcon,
  MapPinIcon,
  StarIcon,
  FilterIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const mockTutors = [
  {
    id: 1,
    name: 'Anjali Sharma',
    subject: 'Mathematics',
    rating: 4.9,
    reviews: 128,
    price: 20,
    location: 'London',
    experience: '8 years',
    qualifications: 'M.Sc Mathematics',
    availability: ['Mon', 'Wed', 'Fri'],
    avatar: 'A',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    subject: 'Physics',
    rating: 4.8,
    reviews: 95,
    price: 24,
    location: 'Manchester',
    experience: '5 years',
    qualifications: 'M.Sc Physics',
    availability: ['Tue', 'Thu', 'Sat'],
    avatar: 'R',
  },
  {
    id: 3,
    name: 'Priya Patel',
    subject: 'Chemistry',
    rating: 5.0,
    reviews: 156,
    price: 22,
    location: 'Birmingham',
    experience: '10 years',
    qualifications: 'Ph.D Chemistry',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    avatar: 'P',
  },
  {
    id: 4,
    name: 'Suresh Kumar',
    subject: 'Computer Science',
    rating: 4.7,
    reviews: 78,
    price: 28,
    location: 'Edinburgh',
    experience: '6 years',
    qualifications: 'M.Tech Computer Science',
    availability: ['Mon', 'Wed', 'Sat'],
    avatar: 'S',
  },
  {
    id: 5,
    name: 'Neha Gupta',
    subject: 'English',
    rating: 4.9,
    reviews: 112,
    price: 18,
    location: 'Leeds',
    experience: '7 years',
    qualifications: 'MA English',
    availability: ['Tue', 'Thu', 'Fri'],
    avatar: 'N',
  },
  {
    id: 6,
    name: 'Amit Singh',
    subject: 'Biology',
    rating: 4.6,
    reviews: 67,
    price: 21,
    location: 'Glasgow',
    experience: '4 years',
    qualifications: 'M.Sc Biology',
    availability: ['Mon', 'Wed', 'Fri'],
    avatar: 'A',
  },
];

const subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English',
  'History',
  'Geography',
];

const locations = ['London', 'Manchester', 'Birmingham', 'Edinburgh'];

export default function TutorSearch() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [priceRange, setPriceRange] = useState([10, 40]);
  const [minRating, setMinRating] = useState(3);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const bgColor = useColorModeValue('white', 'gray.800');

  const filteredTutors = mockTutors.filter((tutor) => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutor.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = !selectedSubject || tutor.subject === selectedSubject;
    const matchesLocation = !selectedLocation || tutor.location === selectedLocation;
    const matchesPrice = tutor.price >= priceRange[0] && tutor.price <= priceRange[1];
    const matchesRating = tutor.rating >= minRating;
    return matchesSearch && matchesSubject && matchesLocation && matchesPrice && matchesRating;
  });

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.xl">
        {/* Header */}
        <VStack spacing={4} mb={8} align="stretch">
          <Heading size="xl">Find Your Perfect Tutor</Heading>
          <Text color="gray.600">
            Search through our network of qualified tutors across the UK
          </Text>
        </VStack>

        {/* Search Bar */}
        <Box bg="white" p={6} borderRadius="xl" boxShadow="md" mb={6}>
          <HStack spacing={4}>
            <InputGroup>
              <InputLeftElement>
                <SearchIcon size={20} color="gray.400" />
              </InputLeftElement>
              <Input
                placeholder="Search by name or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="lg"
              />
            </InputGroup>
            <Button
              leftIcon={<FilterIcon size={20} />}
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              size="lg"
            >
              Filters
            </Button>
          </HStack>
        </Box>

        {/* Filters Panel */}
        {showFilters && (
          <Box bg="white" p={6} borderRadius="xl" boxShadow="md" mb={6}>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
              <Box>
                <Text fontWeight="bold" mb={2}>Subject</Text>
                <Select
                  placeholder="All Subjects"
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </Select>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Location</Text>
                <Select
                  placeholder="All Locations"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  {locations.map((location) => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </Select>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Price Range (£/hr)</Text>
                <RangeSlider
                  aria-label={['min', 'max']}
                  min={0}
                  max={60}
                  step={1}
                  value={priceRange}
                  onChange={setPriceRange}
                >
                  <RangeSliderTrack>
                    <RangeSliderFilledTrack bg="brand.500" />
                  </RangeSliderTrack>
                  <RangeSliderThumb index={0} />
                  <RangeSliderThumb index={1} />
                </RangeSlider>
                <HStack justify="space-between" mt={2}>
                  <Text fontSize="sm">£{priceRange[0]}</Text>
                  <Text fontSize="sm">£{priceRange[1]}</Text>
                </HStack>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Minimum Rating</Text>
                <Slider
                  aria-label="min-rating"
                  min={0}
                  max={5}
                  step={0.5}
                  value={minRating}
                  onChange={setMinRating}
                >
                  <SliderTrack>
                    <SliderFilledTrack bg="brand.500" />
                  </SliderTrack>
                  <SliderThumb />
                </Slider>
                <Text fontSize="sm" mt={2}>{minRating} stars and above</Text>
              </Box>
            </SimpleGrid>
          </Box>
        )}

        {/* Results Count */}
        <Flex justify="space-between" align="center" mb={6}>
          <Text color="gray.600">
            Found {filteredTutors.length} tutors matching your criteria
          </Text>
        </Flex>

        {/* Tutor Cards */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {filteredTutors.map((tutor) => (
            <Card key={tutor.id} bg={bgColor} borderRadius="xl" overflow="hidden" boxShadow="md">
              <CardBody p={6}>
                <Flex align="center" mb={4}>
                  <Avatar
                    size="xl"
                    name={tutor.name}
                    bg="brand.500"
                    color="white"
                    mr={4}
                  />
                  <Box flex={1}>
                    <Heading size="md">{tutor.name}</Heading>
                    <Text color="gray.600">{tutor.subject}</Text>
                    <HStack spacing={1} mt={1}>
                      <Icon as={StarIcon} size={16} color="yellow.500" />
                      <Text fontSize="sm" fontWeight="bold">{tutor.rating}</Text>
                      <Text fontSize="sm" color="gray.600">({tutor.reviews} reviews)</Text>
                    </HStack>
                  </Box>
                </Flex>

                <VStack align="start" spacing={2} mb={4}>
                  <HStack>
                    <Icon as={MapPinIcon} size={16} color="gray.500" />
                    <Text fontSize="sm" color="gray.600">{tutor.location}</Text>
                  </HStack>
                  <HStack>
                    <Text fontSize="lg" fontWeight="bold" color="brand.500">
                      £{tutor.price}/hr
                    </Text>
                  </HStack>
                  <Text fontSize="sm" color="gray.600">
                    {tutor.experience} experience • {tutor.qualifications}
                  </Text>
                </VStack>

                <HStack spacing={2} mb={4} flexWrap="wrap">
                  {tutor.availability.slice(0, 3).map((day) => (
                    <Badge key={day} colorScheme="green" variant="subtle">
                      {day}
                    </Badge>
                  ))}
                  {tutor.availability.length > 3 && (
                    <Badge colorScheme="gray">+{tutor.availability.length - 3}</Badge>
                  )}
                </HStack>

                <Button
                  w="full"
                  colorScheme="brand"
                  onClick={() => navigate(`/tutor/${tutor.id}`)}
                >
                  View Profile
                </Button>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>

        {filteredTutors.length === 0 && (
          <Box textAlign="center" py={12}>
            <Text fontSize="lg" color="gray.500">
              No tutors found matching your criteria. Try adjusting your filters.
            </Text>
          </Box>
        )}
      </Container>
    </Box>
  );
}
