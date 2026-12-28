import { useLayoutEffect } from 'react';
import { Button, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusView } from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { data, isPending, isError, refetch } = useSessions();
  const sessions = data ?? [];
  const session = sessions.find((s) => s.id === route.params.sessionId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: session?.subject });
  }, [navigation, session]);

  if (isPending) return <StatusView loading />;
  if (isError && !data) return <StatusView message="Couldn't load sessions." onRetry={() => refetch()} />;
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