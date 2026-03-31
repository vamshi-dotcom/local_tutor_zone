import React from 'react';
import {
  Box,
  Spinner,
  Center,
  Text,
  VStack,
} from '@chakra-ui/react';

export default function LoadingSpinner({ message = 'Loading...', size = 'xl' }) {
  return (
    <Center minH="50vh">
      <VStack spacing={4}>
        <Spinner
          thickness="4px"
          speed="0.65s"
          emptyColor="gray.200"
          color="brand.500"
          size={size}
        />
        {message && (
          <Text color="gray.500" fontSize="sm">
            {message}
          </Text>
        )}
      </VStack>
    </Center>
  );
}
