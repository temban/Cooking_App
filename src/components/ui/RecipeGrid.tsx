import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import RecipeCard from './RecipeCard';
import { Recipe } from '@/data/mockData';

interface RecipeGridProps {
    recipes: Recipe[];
    title: string;
    showTitle?: boolean;
    marginBottom?: number;
}

const { width: screenWidth } = Dimensions.get('window');

export default function RecipeGrid({ recipes, title, showTitle = true, marginBottom = 10 }: RecipeGridProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const styles = StyleSheet.create({
        container: {
            marginBottom: marginBottom,
        },
        title: {
            fontSize: 22,
            fontWeight: 'bold',
            marginHorizontal: 20,
            marginBottom: 15,
            color: colors.text,
        },
        horizontalScroll: {
            paddingHorizontal: 20,
        },
        rowContainer: {
            flexDirection: 'row',
            marginTop: 2,
            marginBottom: 2
        },
    });

    const render4x20Grid = () => (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
        >
            <View style={styles.rowContainer}>
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </View>
        </ScrollView>
    );

    const render3x20Grid = () => (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
        >
            <View style={styles.rowContainer}>
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </View>
        </ScrollView>
    );

    const render1x25Grid = () => (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
        >
            <View style={styles.rowContainer}>
                {recipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </View>
        </ScrollView>
    );

    const renderGrid = () => {
        const gridType = recipes[0]?.gridType;

        switch (gridType) {
            case '4x20':
                return render4x20Grid();
            case '3x20':
                return render3x20Grid();
            case '1x25':
                return render1x25Grid();
            default:
                return render4x20Grid();
        }
    };

    return (
        <View style={styles.container}>
            {showTitle && title ? (
                <Text style={styles.title}>{title}</Text>
            ) : null}
            {renderGrid()}
        </View>
    );
}