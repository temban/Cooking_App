import React from 'react';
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
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { dietaryOptions } from '@/data/mockData';

export default function UserSettingsScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { preferences, updatePreference, toggleRestriction, toggleAppliance } = useUserPreferences();

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },
        safeArea: {
            flex: 1,
        },
        header: {
            flexDirection: 'row',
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
            marginLeft: 15,
        },
        settingSection: {
            marginBottom: 30,
        },
        settingTitle: {
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 15,
            color: colors.text,
            marginHorizontal: 20,
        },
        optionsRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingHorizontal: 20,
        },
        optionChip: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 25,
            marginRight: 10,
            marginBottom: 10,
            backgroundColor: colors.chip,
        },
        activeOptionChip: {
            backgroundColor: colors.chipActive,
        },
        optionChipText: {
            fontSize: 14,
            color: colors.text,
        },
        activeOptionChipText: {
            color: '#fff',
            fontWeight: 'bold',
        },
        kitchenGrid: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingHorizontal: 20,
            justifyContent: 'space-between',
        },
        applianceCard: {
            width: '30%',
            height: 100,
            backgroundColor: colors.chip,
            borderRadius: 12,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 15,
            padding: 10,
        },
        activeApplianceCard: {
            backgroundColor: colors.chipActive,
        },
        applianceText: {
            marginTop: 8,
            fontSize: 12,
            textAlign: 'center',
            color: colors.text,
        },
        activeApplianceText: {
            color: '#fff',
        },
        divider: {
            height: 1,
            backgroundColor: colors.border,
            marginHorizontal: 20,
            marginVertical: 20
        },
    });

    const renderOptionChips = (options: string[], selected: any, onSelect: (option: string) => void, isMulti = false) => (
        <View style={styles.optionsRow}>
            {options.map(option => {
                const isActive = isMulti
                    ? selected.includes(option)
                    : selected === option;

                return (
                    <TouchableOpacity
                        key={option}
                        style={[
                            styles.optionChip,
                            isActive && styles.activeOptionChip
                        ]}
                        onPress={() => onSelect(option)}
                    >
                        <Text style={[
                            styles.optionChipText,
                            isActive && styles.activeOptionChipText
                        ]}>
                            {option}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container}>
                {/* Header with Back Button */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Settings</Text>
                </View>

                {/* Current Focus */}
                <View style={styles.settingSection}>
                    <Text style={styles.settingTitle}># What is your current focus?</Text>
                    {renderOptionChips(
                        dietaryOptions.focus,
                        preferences.focus,
                        (focus) => updatePreference('focus', focus)
                    )}
                </View>

                {/* Dietary Preferences */}
                <View style={styles.settingSection}>
                    <Text style={styles.settingTitle}># What do you like eating?</Text>
                    {renderOptionChips(
                        dietaryOptions.preferences,
                        preferences.dietaryPreference,
                        (pref) => updatePreference('dietaryPreference', pref)
                    )}
                </View>

                {/* Restrictions */}
                <View style={styles.settingSection}>
                    <Text style={styles.settingTitle}># What don't you eat?</Text>
                    {renderOptionChips(
                        dietaryOptions.restrictions,
                        preferences.restrictions,
                        toggleRestriction,
                        true
                    )}
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* My Kitchen */}
                <View style={styles.settingSection}>
                    <Text style={styles.settingTitle}>## My Kitchen</Text>
                    <View style={styles.kitchenGrid}>
                        {dietaryOptions.appliances.map(appliance => (
                            <TouchableOpacity
                                key={appliance.name}
                                style={[
                                    styles.applianceCard,
                                    preferences.kitchenAppliances.includes(appliance.name) && styles.activeApplianceCard
                                ]}
                                onPress={() => toggleAppliance(appliance.name)}
                            >
                                <Ionicons
                                    name={appliance.icon as any}
                                    size={32}
                                    color={preferences.kitchenAppliances.includes(appliance.name) ? '#fff' : colors.icon}
                                />
                                <Text style={[
                                    styles.applianceText,
                                    preferences.kitchenAppliances.includes(appliance.name) && styles.activeApplianceText
                                ]}>
                                    {appliance.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}