import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

interface HeaderProps {
  title: string;
  onProfilePress: () => void;
  showProfile?: boolean;
}

export default function Header({ title, onProfilePress, showProfile = true }: HeaderProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const styles = StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
    },
    profileIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.tint,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    profileImage: {
      width: 40,
      height: 40,
      borderRadius: 20,
    },
  });

  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      {showProfile && (
        <TouchableOpacity style={styles.profileIcon} onPress={onProfilePress}>
          {/* Replace with your actual image */}
          <Image 
            source={require('@/assets/images/Blaise.jpg')} 
            style={styles.profileImage}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}