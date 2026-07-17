/**
 * SchoolPicker
 *
 * Multi-select grid of Buddhist tradition cards, used in both Onboarding
 * and Settings. Includes a "Non-sectarian / General" option which maps to
 * the engine's special 'all' school id (shows every tradition's days).
 */
import React from 'react';
import { View, Text, Pressable, StyleSheet, useColorScheme } from 'react-native';
import { light, dark, spacing, radius } from '../theme/colors';
import { SCHOOLS } from '../data/holidays';

const NON_SECTARIAN = {
  id: 'all',
  name: 'Non-sectarian / General',
  nameTib: 'རིས་མེད',
  color: '#D8D2C7',
  description: 'Show holy days and practices from every tradition.',
};

const ALL_OPTIONS = [...SCHOOLS, NON_SECTARIAN];

export default function SchoolPicker({ selected, onToggle }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  return (
    <View style={styles.grid}>
      {ALL_OPTIONS.map((school) => {
        const isSelected = selected.includes(school.id);
        return (
          <Pressable
            key={school.id}
            onPress={() => onToggle(school.id)}
            style={[
              styles.card,
              {
                backgroundColor: isSelected ? school.color + '33' : theme.surface,
                borderColor: isSelected ? school.color : theme.border,
                borderWidth: isSelected ? 2 : 1,
              },
            ]}
          >
            <View style={[styles.dot, { backgroundColor: school.color }]} />
            <Text style={[styles.name, { color: theme.text }]}>{school.name}</Text>
            <Text style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>
              {school.description}
            </Text>
            {isSelected && (
              <View style={[styles.checkmark, { backgroundColor: theme.primary }]}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    minHeight: 120,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    lineHeight: 16,
  },
  checkmark: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
