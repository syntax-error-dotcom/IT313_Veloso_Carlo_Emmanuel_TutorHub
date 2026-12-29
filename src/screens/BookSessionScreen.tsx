import { useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, ScrollView, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { useBookSession, useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { hasConflict } from '@/utils/hasConflict';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});
  const book = useBookSession();

  const { data: sessions = [] } = useSessions();
  const { data: bookings = [] } = useBookings();
  const booked = sessions.filter((s) => bookings.some((b) => b.session_id === s.id));
  const current = sessions.find((s) => s.id === route.params.sessionId);
  const clash = current ? hasConflict(current, booked) : null;

  function submit() {
    const next: typeof errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'A student ID has 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Describe the topic in at least 5 characters.';
    setErrors(next);

    if (Object.keys(next).length > 0) return;

    book.mutate(
      { session_id: route.params.sessionId, student_id: studentId, topic: topic.trim() },
      {
        onSuccess: () => navigation.goBack(),
        onError: (e) =>
          Alert.alert(
            'Not booked',
            (e as { code?: string }).code === '23505'
              ? 'You already booked this session.'
              : "Couldn't book. Try again.",
          ),
      },
    );
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
        {clash && (
          <Text style={{ color: '#B45309' }}>
            Conflicts with {clash.subject}, {clash.day} {clash.start_time}-{clash.end_time}
          </Text>
        )}
        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          keyboardType="number-pad"
          error={errors.studentId}
        />
        <FormField
          label="What do you need help with?"
          value={topic}
          onChangeText={setTopic}
          multiline
          error={errors.topic}
        />
        <Button
          title={clash ? 'Book anyway' : 'Book session'}
          onPress={submit}
          disabled={book.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
