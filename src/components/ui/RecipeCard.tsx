import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Recipe } from '@/data/mockData';

interface RecipeCardProps {
    recipe: Recipe;
    onPress?: () => void;
}

const { width: screenWidth } = Dimensions.get('window');

export default function RecipeCard({ recipe, onPress }: RecipeCardProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const getCardSize = () => {
        switch (recipe.gridType) {
            case '4x20':
                // 4x20 - Medium cards for horizontal scrolling
                return {
                    width: 150, // Fixed width for horizontal scroll
                    height: 175,
                    imageHeight: 120,
                    fontSize: 14,
                    marginRight: 15
                };
            case '3x20':
                // 3x20 - Larger cards for horizontal scrolling
                return {
                    width: 200, // Fixed width for horizontal scroll
                    height: 200,
                    imageHeight: 140,
                    fontSize: 16,
                    marginRight: 15
                };
            case '1x25':
                // 1x25 - Largest cards for horizontal scrolling
                return {
                    width: screenWidth * 0.8, // Almost full screen width
                    height: 300,
                    imageHeight: 180,
                    fontSize: 18,
                    marginRight: 20
                };
            default:
                return {
                    width: 160,
                    height: 200,
                    imageHeight: 120,
                    fontSize: 14,
                    marginRight: 15
                };
        }
    };

    const { width, height, imageHeight, fontSize, marginRight } = getCardSize();

    const styles = StyleSheet.create({
        card: {
            width,
            height,
            backgroundColor: colors.card,
            borderRadius: 12,
            overflow: 'hidden',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
            marginRight: marginRight,
        },
        image: {
            width: '100%',
            height: imageHeight,
        },
        info: {
            padding: 12,
            flex: 1,
            justifyContent: 'center',
        },
        title: {
            fontSize: fontSize,
            fontWeight: 'bold',
            marginBottom: 4,
            color: colors.text,
            textAlign: 'center',
        },
        meta: {
            fontSize: fontSize - 2,
            color: colors.icon,
            textAlign: 'center',
        },
    });

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
        >
            <Image
                source={{ uri: recipe.image }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>
                    {recipe.title}
                </Text>
                <Text style={styles.meta}>
                    {recipe.time} • {recipe.difficulty}
                </Text>
            </View>
        </TouchableOpacity>
    );
}