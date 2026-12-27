import { Button, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useLayoutEffect } from 'react';
import { useSessions } from '@/hooks/useSessions';


type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;


export function SessionDetailsScreen({ route, navigation }: Props) {
  const sessions = useSessions();
  const session = sessions.find((s) => s.id === route.params.sessionId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: session?.subject });
  }, [navigation, session]);

  if (!session) return <Text>Session not found.</Text>;

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{session.subject}</Text>
      <Text>{session.tutor}</Text>
      <Text>{session.day} {session.start_time} - {session.end_time}</Text>
      <Text>{session.room}</Text>
      <Text>{session.description}</Text>
      <Button title="Book this session" onPress={() => navigation.navigate('BookSession', { sessionId: session.id })} />
    </View>
  );
}
