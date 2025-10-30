import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  ScrollView, 
  TouchableOpacity,
  StyleSheet 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '@/components/ui/Header';
import RecipeGrid from '@/components/ui/RecipeGrid';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { mockRecipes } from '@/data/mockData';

export default function DiscoverScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Appetizers', 'Main Courses', 'Desserts'];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    safeArea: {
      flex: 1,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.searchBar,
      margin: 20,
      paddingHorizontal: 15,
      paddingVertical: 8,
      borderRadius: 25,
    },
    searchSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      paddingRight: 15,
      borderRightWidth: 1,
      borderRightColor: colors.separator,
    },
    timeSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      paddingHorizontal: 15,
      borderRightWidth: 1,
      borderRightColor: colors.separator,
    },
    pantrySection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      paddingLeft: 15,
    },
    searchInput: {
      flex: 1,
      marginLeft: 10,
      fontSize: 16,
      color: colors.text,
    },
    sectionText: {
      marginLeft: 8,
      fontSize: 14,
      color: colors.text,
    },
    filterContainer: {
      marginBottom: 20,
          paddingHorizontal: 20,
    },
    filterButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.tint,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 25,
      marginHorizontal: 20,
      marginBottom: 15,
      alignSelf: 'flex-start',
    },
    filterButtonText: {
      color: '#fff',
      fontWeight: 'bold',
      marginLeft: 8,
    },
    filterChips: {
      flexDirection: 'row',
    },
    filterContent: {
    alignItems: 'center',
  },
  filterIconChip: {
    paddingHorizontal: 12,
  },
    filterChip: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      marginRight: 10,
      backgroundColor: colors.chip,
    },
    activeFilterChip: {
      backgroundColor: colors.chipActive,
    },
    filterChipText: {
      fontSize: 14,
      color: colors.text,
      marginLeft: 6,
    },
    activeFilterChipText: {
      color: '#fff',
      fontWeight: 'bold',
    },
    heroTitle: {
      fontSize: 26,
      fontWeight: 'bold',
      marginHorizontal: 20,
      marginBottom: 20,
      color: colors.text,
      lineHeight: 34,
    },
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <Header 
          title="Discover" 
          onProfilePress={() => router.push('/user-settings')}
        />
        
        {/* Enhanced Search Bar */}
        <View style={styles.searchBar}>
          <View style={styles.searchSection}>
            <Ionicons name="search" size={18} color={colors.icon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor={colors.icon}
            />
          </View>
          
          <View style={styles.timeSection}>
            <Ionicons name="time-outline" size={18} color={colors.icon} />
            <Text style={styles.sectionText}>Time</Text>
          </View>
          
          <View style={styles.pantrySection}>
            <Ionicons name="basket-outline" size={18} color={colors.icon} />
            <Text style={styles.sectionText}>Pantry</Text>
          </View>
        </View>

        {/* Separate Filter Button */}
        {/* Filter Section - All in one horizontal row */}
<View style={styles.filterContainer}>
  <ScrollView 
    horizontal 
    showsHorizontalScrollIndicator={false}
    style={styles.filterChips}
    contentContainerStyle={styles.filterContent}
  >
    {/* Filter Setup Icon */}
    <TouchableOpacity
      style={[
        styles.filterChip,
        styles.filterIconChip
      ]}
    >
      <Ionicons name="options" size={20} color="#000000ff" />
    </TouchableOpacity>

    {/* Filter Options */}
    {filters.map(filter => (
      <TouchableOpacity
        key={filter}
        style={[
          styles.filterChip,
          activeFilter === filter && styles.activeFilterChip
        ]}
        onPress={() => setActiveFilter(filter)}
      >
        <Text style={[
          styles.filterChipText,
          activeFilter === filter && styles.activeFilterChipText
        ]}>
          {filter}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>

        {/* Hero Section */}
        <View>
          <Text style={styles.heroTitle}>
            Stress free Dinner in real time
          </Text>
        </View>

        {/* 4×20 Grid Block - All rows together with minimal spacing */}
        <View style={{ marginBottom: 30 }}>
          <RecipeGrid recipes={mockRecipes.popular.slice(0, 20)} title="Most Popular (4×20)" showTitle={true} marginBottom={5} />
          <RecipeGrid recipes={mockRecipes.popular.slice(20, 40)} title="" showTitle={false} marginBottom={5} />
          <RecipeGrid recipes={mockRecipes.popular.slice(40, 60)} title="" showTitle={false} marginBottom={5} />
          <RecipeGrid recipes={mockRecipes.popular.slice(60, 80)} title="" showTitle={false} marginBottom={0} />
        </View>

        {/* 3×20 Grid Block - All rows together with minimal spacing */}
        <View style={{ marginBottom: 30 }}>
          <RecipeGrid recipes={mockRecipes.latest.slice(0, 20)} title="Latest Recipes (3×20)" showTitle={true} marginBottom={5} />
          <RecipeGrid recipes={mockRecipes.latest.slice(20, 40)} title="" showTitle={false} marginBottom={5} />
          <RecipeGrid recipes={mockRecipes.latest.slice(40, 60)} title="" showTitle={false} marginBottom={0} />
        </View>
        {/* 1×25 Grid - Single row */}
<RecipeGrid recipes={mockRecipes.featured.slice(0, 25)} title="Featured (1×25)" showTitle={true} marginBottom={30} />
      </ScrollView>
    </SafeAreaView>
  );
}