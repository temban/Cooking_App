import React, { createContext, useContext, useState, ReactNode, ReactElement } from 'react';

export interface UserPreferences {
  focus: string;
  dietaryPreference: string;
  restrictions: string[];
  kitchenAppliances: string[];
}

interface UserPreferencesContextType {
  preferences: UserPreferences;
  updatePreference: (key: keyof UserPreferences, value: any) => void;
  toggleRestriction: (restriction: string) => void;
  toggleAppliance: (appliance: string) => void;
}

// ✅ make sure 'const' is here
const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export function UserPreferencesProvider({ children }: { children: ReactNode }): ReactElement {
  const [preferences, setPreferences] = useState<UserPreferences>({
    focus: 'All',
    dietaryPreference: 'All',
    restrictions: [],
    kitchenAppliances: [],
  });

  const updatePreference = (key: keyof UserPreferences, value: any) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleRestriction = (restriction: string) => {
    setPreferences(prev => ({
      ...prev,
      restrictions: prev.restrictions.includes(restriction)
        ? prev.restrictions.filter(r => r !== restriction)
        : [...prev.restrictions, restriction],
    }));
  };

  const toggleAppliance = (appliance: string) => {
    setPreferences(prev => ({
      ...prev,
      kitchenAppliances: prev.kitchenAppliances.includes(appliance)
        ? prev.kitchenAppliances.filter(a => a !== appliance)
        : [...prev.kitchenAppliances, appliance],
    }));
  };

  const value: UserPreferencesContextType = {
    preferences,
    updatePreference,
    toggleRestriction,
    toggleAppliance,
  };

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export const useUserPreferences = (): UserPreferencesContextType => {
  const context = useContext(UserPreferencesContext);
  if (context === undefined) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider');
  }
  return context;
};
