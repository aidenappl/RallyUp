import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * The app only has light and dark themes. React Native's ColorSchemeName also
 * includes 'unspecified' (RN 0.83+), so anything that is not 'dark' is 'light'.
 */
export function useColorScheme(): 'light' | 'dark' {
  return useRNColorScheme() === 'dark' ? 'dark' : 'light';
}
