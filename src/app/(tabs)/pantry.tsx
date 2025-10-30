import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity,
  StyleSheet 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '@/components/ui/Header';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function PantryScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [activeMode, setActiveMode] = useState('Start Cooking');

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    safeArea: {
      flex: 1,
    },
    modeToggle: {
      flexDirection: 'row', 
      margin: 20, 
      backgroundColor: colors.chip,
      borderRadius: 25,
      padding: 4
    },
    modeButton: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 20,
      alignItems: 'center'
    },
    activeModeButton: {
      backgroundColor: colors.chipActive,
    },
    modeText: {
      fontWeight: 'bold'
    },
    activeModeText: {
      color: '#fff',
    },
    inactiveModeText: {
      color: colors.text,
    },
    content: {
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center' 
    },
    flipText: {
      fontSize: 32, 
      fontWeight: 'bold', 
      color: colors.tint,
      marginBottom: 20 
    },
    description: {
      fontSize: 18, 
      color: colors.icon,
      textAlign: 'center',
      marginHorizontal: 40
    },
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header 
          title="Pantry" 
          onProfilePress={() => router.push('/user-settings')}
        />
        
        {/* Mode Toggle */}
        <View style={styles.modeToggle}>
          {['Start Cooking', 'Plan your Meal'].map(mode => (
            <TouchableOpacity
              key={mode}
              style={[
                styles.modeButton,
                activeMode === mode && styles.activeModeButton
              ]}
              onPress={() => setActiveMode(mode)}
            >
              <Text style={[
                styles.modeText,
                activeMode === mode ? styles.activeModeText : styles.inactiveModeText
              ]}>
                {mode}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.flipText}>
            FLIP
          </Text>
          <Text style={styles.description}>
            {activeMode === 'Start Cooking' 
              ? 'Get ready to start cooking your selected recipe!' 
              : 'Plan your perfect meal based on your preferences and pantry items.'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}