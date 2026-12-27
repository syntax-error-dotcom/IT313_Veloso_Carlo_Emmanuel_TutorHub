import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Button, KeyboardAvoidingView, ScrollView, Text, View } from 'react-native';
import { sessions } from '../data/sessions';
import type { RootStackParamList } from '../navigation/types';
import { useState } from 'react';
import { FormField } from '../components/FormField';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ navigation }: Props) {
    const [student, setStudentId] = useState('');
    const [topic, setTopic] = useState('');
    const [errors, setErrors] = useState<{studentId?: string, topic?: string}>({});

    function submit() {
        const next: typeof errors = {};
        if (!/^\d{8}$/.test(student)) {
            next.studentId = 'Student ID must be 8 digits';
        }
        if (!topic.trim() || topic.trim().length < 5) {
            next.topic = 'Describe the topic in at least 5 characters';
        }
        setErrors(next);

        if (Object.keys(next).length === 0) {
            Alert.alert('Session booked successfully!');
            navigation.goBack();
        }
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1, padding: 16 }} behavior="padding">
            <ScrollView contentContainerStyle={{ gap: 12, padding:16 }} keyboardShouldPersistTaps="handled">
                <FormField
                    label="Student ID"
                    value={student}
                    onChangeText={setStudentId}
                    error={errors.studentId}
                />
                <FormField
                    label="Topic"
                    value={topic}
                    onChangeText={setTopic}
                    error={errors.topic}
                />
                <Button title="Book Session" onPress={submit} />
            </ScrollView>
        </KeyboardAvoidingView>
    )



}