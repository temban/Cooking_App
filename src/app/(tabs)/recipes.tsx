import React, { useState } from 'react';
import {
    View,
    Text,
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
import { userRecipes } from '@/data/mockData';

export default function RecipesScreen() {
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
        filterContainer: {
            marginBottom: 20,
            marginTop: 10,
            paddingHorizontal: 10,
        },
        filterButtonText: {
            color: '#fff',
            fontWeight: 'bold',
            marginLeft: 8,
        },
        filterChips: {
            flexDirection: 'row',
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
        filterIconChip: {
            paddingHorizontal: 12,
        },
        activeFilterChip: {
            backgroundColor: colors.chipActive,
        },
        filterChipText: {
            fontSize: 14,
            color: colors.text,
        },
        filterContent: {
            alignItems: 'center',
        },
        activeFilterChipText: {
            color: '#fff',
            fontWeight: 'bold',
        },
    });

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container}>
                <Header
                    title="Personal Cook Book"
                    onProfilePress={() => router.push('/user-settings')}
                />
                {/* Filter Section - All in one row */}
                <View style={styles.filterContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.filterChips}
                        contentContainerStyle={styles.filterContent}
                    >
                        {/* Filter Setup Icon (replaces "Filter Recipes" button) */}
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

                {/* 4×20 Grid Block - All rows together */}
                <View style={{ marginBottom: 30 }}>
                    <RecipeGrid recipes={userRecipes.appetizers.slice(0, 20)} title="Appetizers (4×20)" showTitle={true} marginBottom={5} />
                    <RecipeGrid recipes={userRecipes.appetizers.slice(20, 40)} title="" showTitle={false} marginBottom={5} />
                    <RecipeGrid recipes={userRecipes.appetizers.slice(40, 60)} title="" showTitle={false} marginBottom={5} />
                    <RecipeGrid recipes={userRecipes.appetizers.slice(60, 80)} title="" showTitle={false} marginBottom={0} />
                </View>

                {/* 3×20 Grid Block - All rows together */}
                <View style={{ marginBottom: 30 }}>
                    <RecipeGrid recipes={userRecipes.mainCourses.slice(0, 20)} title="Main Courses (3×20)" showTitle={true} marginBottom={5} />
                    <RecipeGrid recipes={userRecipes.mainCourses.slice(20, 40)} title="" showTitle={false} marginBottom={5} />
                    <RecipeGrid recipes={userRecipes.mainCourses.slice(40, 60)} title="" showTitle={false} marginBottom={0} />
                </View>

                {/* 1×25 Grid - Single row */}
                <RecipeGrid recipes={userRecipes.desserts.slice(0, 25)} title="Desserts (1×25)" showTitle={true} marginBottom={30} />
            </ScrollView>
        </SafeAreaView>
    );
}