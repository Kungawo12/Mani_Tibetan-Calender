import React from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { light, dark, spacing, radius } from '../theme/colors';
import KarmaBadge, { fullMultiplierLabel } from './KarmaBadge';

const SCHOOL_LABELS = {
  gelug: 'Gelug',
  nyingma: 'Nyingma',
  kagyu: 'Kagyu',
  sakya: 'Sakya',
  bon: 'Bön',
  all: 'All traditions',
};

const REGION_LABELS = {
  tibet: 'Tibet',
  bhutan: 'Bhutan',
  nepal: 'Nepal',
  ladakh: 'Ladakh',
  other: 'Diaspora',
  all: 'All regions',
};

export default function FestivalDetailModal({ holiday, dateLabel, visible, onClose }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? dark : light;

  if (!holiday) return null;

  // Which traditions observe this
  const traditionTags = [];
  if (holiday.schools) {
    holiday.schools.forEach((s) => {
      if (SCHOOL_LABELS[s]) traditionTags.push(SCHOOL_LABELS[s]);
    });
  }
  if (holiday.regions) {
    holiday.regions.forEach((r) => {
      if (r !== 'all' && REGION_LABELS[r]) traditionTags.push(REGION_LABELS[r]);
    });
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: theme.background }]}>
        <View style={[styles.handle, { backgroundColor: theme.border }]} />

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Title + karma badge */}
          <View style={styles.titleRow}>
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={3}>
              {holiday.name}
            </Text>
            {holiday.multiplier > 1 && (
              <KarmaBadge multiplier={holiday.multiplier} />
            )}
          </View>

          {/* Tradition tags */}
          {traditionTags.length > 0 && (
            <View style={styles.tagsRow}>
              {traditionTags.map((t, i) => (
                <View
                  key={i}
                  style={[styles.tag, { backgroundColor: theme.primary + '18', borderColor: theme.primary + '50' }]}
                >
                  <Text style={[styles.tagText, { color: theme.primary }]}>{t}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Date */}
          {dateLabel ? (
            <View style={[styles.dateBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={[styles.dateBoxLabel, { color: theme.textSecondary }]}>WHEN</Text>
              <Text style={[styles.dateBoxValue, { color: theme.text }]}>{dateLabel}</Text>
            </View>
          ) : null}

          {/* Description */}
          {holiday.description ? (
            <View style={styles.block}>
              <Text style={[styles.blockTitle, { color: theme.text }]}>About</Text>
              <Text style={[styles.blockBody, { color: theme.textSecondary }]}>
                {holiday.description}
              </Text>
            </View>
          ) : null}

          {/* History / origin */}
          {holiday.history ? (
            <View style={styles.block}>
              <Text style={[styles.blockTitle, { color: theme.text }]}>History & Origin</Text>
              <Text style={[styles.blockBody, { color: theme.textSecondary }]}>
                {holiday.history}
              </Text>
            </View>
          ) : null}

          {/* Practices */}
          {holiday.practices?.length > 0 ? (
            <View style={styles.block}>
              <Text style={[styles.blockTitle, { color: theme.text }]}>Practices</Text>
              <View style={styles.practicesList}>
                {holiday.practices.map((p, i) => (
                  <View key={i} style={styles.practiceItem}>
                    <View style={[styles.practiceDot, { backgroundColor: theme.primary }]} />
                    <Text style={[styles.practiceText, { color: theme.textSecondary }]}>{p}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {/* Merit multiplier */}
          {holiday.multiplier > 1 && (
            <View style={[styles.meritBox, { backgroundColor: '#D4AF3715', borderColor: '#D4AF3740' }]}>
              <Text style={[styles.meritTitle, { color: '#9C7E1F' }]}>Karma Multiplier</Text>
              <Text style={[styles.meritBody, { color: '#9C7E1F' }]}>
                Virtuous actions performed during {holiday.name} carry merit multiplied{' '}
                {fullMultiplierLabel(holiday.multiplier)}.
              </Text>
            </View>
          )}
        </ScrollView>

        <Pressable
          style={[styles.closeBtn, { backgroundColor: theme.primary }]}
          onPress={onClose}
        >
          <Text style={styles.closeBtnText}>Close</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    maxHeight: '80%',
    paddingBottom: spacing.lg,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    flex: 1,
    lineHeight: 28,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  tag: {
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  tagText: { fontSize: 11, fontWeight: '700' },
  dateBox: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  dateBoxLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 3,
  },
  dateBoxValue: { fontSize: 14, fontWeight: '600' },
  block: { marginBottom: spacing.lg },
  blockTitle: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  blockBody: {
    fontSize: 14,
    lineHeight: 22,
  },
  practicesList: { gap: spacing.xs },
  practiceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  practiceDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
    flexShrink: 0,
  },
  practiceText: { fontSize: 14, lineHeight: 22, flex: 1 },
  meritBox: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  meritTitle: { fontSize: 13, fontWeight: '700', marginBottom: 4 },
  meritBody: { fontSize: 13, lineHeight: 19 },
  closeBtn: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  closeBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
