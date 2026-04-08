import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  RangeSlider,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  RangeSliderTrack,
  Select,
  SimpleGrid,
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
  Spinner,
  Text,
  VStack,
} from '@chakra-ui/react';
import { FilterIcon, SearchIcon } from 'lucide-react';
import TutorCard from '../components/TutorCard';
import { searchAPI, tutorAPI } from '../services/api';

export default function TutorSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [priceRange, setPriceRange] = useState([0, 60]);
  const [minRating, setMinRating] = useState(0);
  const [subjects, setSubjects] = useState([]);
  const [locations, setLocations] = useState([]);
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const [subjectsResponse, locationsResponse, tutorsResponse] = await Promise.all([
        searchAPI.getSubjects(),
        searchAPI.getLocations(),
        tutorAPI.getAllTutors({
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
          minRating
        })
      ]);

      setSubjects(subjectsResponse?.data?.subjects || []);
      setLocations(locationsResponse?.data?.locations || []);
      setTutors(tutorsResponse?.data?.tutors || []);
    } catch (loadError) {
      setError(loadError.message || 'Failed to load tutors.');
    } finally {
      setLoading(false);
    }
  }, [minRating, priceRange]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const runSearch = async () => {
    setSearching(true);
    setError('');

    try {
      let response;

      if (searchTerm.trim()) {
        response = await searchAPI.searchTutors(searchTerm.trim());
        setTutors(response?.data?.tutors || []);
      } else {
        response = await tutorAPI.getAllTutors({
          subject: selectedSubject || undefined,
          city: selectedLocation || undefined,
          minPrice: priceRange[0],
          maxPrice: priceRange[1],
          minRating: minRating || undefined,
          sortBy: 'rating',
          sortOrder: 'desc'
        });
        setTutors(response?.data?.tutors || []);
      }
    } catch (searchError) {
      setError(searchError.message || 'Failed to search tutors.');
      setTutors([]);
    } finally {
      setSearching(false);
    }
  };

  const filteredTutors = tutors.filter((tutor) => {
    const subjectNames = tutor.subjects ? tutor.subjects.split(',').map((item) => item.trim()) : [];
    const matchesSubject = !selectedSubject || subjectNames.includes(selectedSubject);
    const matchesLocation = !selectedLocation || tutor.city === selectedLocation;
    const matchesPrice =
      Number(tutor.hourly_rate || 0) >= priceRange[0] && Number(tutor.hourly_rate || 0) <= priceRange[1];
    const matchesRating = Number(tutor.rating_avg || 0) >= minRating;

    return matchesSubject && matchesLocation && matchesPrice && matchesRating;
  });

  return (
    <Box bg="gray.50" minH="100vh" py={8}>
      <Container maxW="container.xl">
        <VStack spacing={4} mb={8} align="stretch">
          <Heading size="xl">Find Your Perfect Tutor</Heading>
          <Text color="gray.600">
            Search through our network of qualified tutors across the UK
          </Text>
        </VStack>

        <Box bg="white" p={6} borderRadius="xl" boxShadow="md" mb={6}>
          <HStack spacing={4} align="stretch">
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
            <Button leftIcon={<FilterIcon size={20} />} onClick={() => setShowFilters(!showFilters)} variant="outline" size="lg">
              Filters
            </Button>
            <Button colorScheme="brand" size="lg" onClick={runSearch} isLoading={searching}>
              Search
            </Button>
          </HStack>
        </Box>

        {showFilters && (
          <Box bg="white" p={6} borderRadius="xl" boxShadow="md" mb={6}>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
              <Box>
                <Text fontWeight="bold" mb={2}>Subject</Text>
                <Select placeholder="All Subjects" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.name}>
                      {subject.name}
                    </option>
                  ))}
                </Select>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Location</Text>
                <Select placeholder="All Locations" value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
                  {locations.map((location) => (
                    <option key={`${location.city}-${location.state || ''}`} value={location.city}>
                      {location.city}{location.state ? `, ${location.state}` : ''}
                    </option>
                  ))}
                </Select>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Price Range (£/hr)</Text>
                <RangeSlider aria-label="Price range" min={0} max={100} step={1} value={priceRange} onChange={setPriceRange}>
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
                <Slider aria-label="minimum-rating" min={0} max={5} step={0.5} value={minRating} onChange={setMinRating}>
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

        <Flex justify="space-between" align="center" mb={6}>
          <Text color="gray.600">
            Found {filteredTutors.length} tutors matching your criteria
          </Text>
        </Flex>

        {error && (
          <Alert status="error" borderRadius="lg" mb={6}>
            <AlertIcon />
            {error}
          </Alert>
        )}

        {loading ? (
          <VStack py={12} spacing={4}>
            <Spinner size="xl" color="brand.500" />
            <Text color="gray.600">Loading tutors...</Text>
          </VStack>
        ) : (
          <>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
              {filteredTutors.map((tutor) => (
                <TutorCard key={tutor.id} tutor={tutor} />
              ))}
            </SimpleGrid>

            {filteredTutors.length === 0 && (
              <Box textAlign="center" py={12}>
                <Text fontSize="lg" color="gray.500">
                  No tutors found matching your criteria. Try adjusting your filters.
                </Text>
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
