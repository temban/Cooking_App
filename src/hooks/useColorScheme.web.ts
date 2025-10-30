// This is a web-specific implementation to avoid flash of unstyled content
import { useEffect, useState } from 'react';
import { useColorScheme as _useColorScheme } from 'react-native';

export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = _useColorScheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}