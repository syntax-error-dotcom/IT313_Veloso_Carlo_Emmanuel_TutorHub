import { useState } from 'react';
import { Alert, Button, KeyboardAvoidingView, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { useBookSession } from '@/hooks/useBookings';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});
  const book = useBookSession();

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
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId}
          keyboardType="number-pad" error={errors.studentId} />
        <FormField label="What do you need help with?" value={topic} onChangeText={setTopic}
          multiline error={errors.topic} />
        <Button title="Book session" onPress={submit} disabled={book.isPending} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}