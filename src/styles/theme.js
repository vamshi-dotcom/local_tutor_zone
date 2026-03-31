import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    brand: {
      50: '#e6f7ff',
      100: '#b3e0ff',
      200: '#80c9ff',
      300: '#4db2ff',
      400: '#1a9bff',
      500: '#0082e6',
      600: '#0066b3',
      700: '#004a80',
      800: '#002e4d',
      900: '#00121a',
    },
    accent: {
      50: '#fff5e6',
      100: '#ffe6cc',
      200: '#ffd6b3',
      300: '#ffc799',
      400: '#ffb880',
      500: '#ffa966',
      600: '#ff9a4d',
      700: '#ff8b33',
      800: '#ff7c1a',
      900: '#ff6d00',
    },
  },
  fonts: {
    heading: 'Poppins, sans-serif',
    body: 'Inter, sans-serif',
  },
  styles: {
    global: {
      'html, body': {
        bg: 'gray.50',
        color: 'gray.800',
      },
    },
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: 'brand',
      },
      variants: {
        solid: {
          _hover: {
            transform: 'translateY(-2px)',
            boxShadow: 'lg',
          },
          transition: 'all 0.2s',
        },
      },
    },
    Card: {
      baseStyle: {
        borderRadius: 'xl',
        overflow: 'hidden',
      },
    },
  },
});

export default theme;
