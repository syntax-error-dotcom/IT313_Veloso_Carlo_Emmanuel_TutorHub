import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { TutorSession } from '../types/tutoring';

type Props = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
};

export function SessionCard({ session, booked, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.circle, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0)}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.subject}>{session.subject}</Text>
          {booked && <Text style={styles.badge}>Booked</Text>}
        </View>
        <Text style={styles.meta}>
          {session.category} · {session.day} {session.start_time}
        </Text>
        <Text numberOfLines={2}>{session.description}</Text>
      </View>
    </Pressable>
  );
}

//stylesheets
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    margin: 8,
    borderRadius: 12,
    backgroundColor: '#fff',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 3 },
    }),
  },
  pressed: { opacity: 0.6 },
  circle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  body: { flex: 1, gap: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  subject: { fontSize: 16, fontWeight: 'bold' },
  badge: { fontSize: 11, backgroundColor: '#FBBF24', paddingHorizontal: 8, borderRadius: 8 },
  meta: { color: '#666', fontSize: 12 },
});