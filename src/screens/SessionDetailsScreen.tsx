import { Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { sessions } from '../data/sessions';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route }: Props) {
  const session = sessions.find((s) => s.id === route.params.sessionId);

  if (!session) return <Text>Session not found.</Text>;

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{session.subject}</Text>
      <Text>{session.tutor}</Text>
      <Text>{session.day} {session.start_time} - {session.end_time}</Text>
      <Text>{session.room}</Text>
      <Text>{session.description}</Text>
    </View>
  );
}