import { useLayoutEffect } from 'react';
import { Alert, Button, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusView } from '@/components/StatusView';
import { useBookings, useCancelBooking } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { data, isPending, isError, refetch } = useSessions();
  const { data: bookings } = useBookings();
  const cancel = useCancelBooking();
  const session = data?.find((s) => s.id === route.params.sessionId);
  const booking = bookings?.find((b) => b.session_id === route.params.sessionId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: session?.subject });
  }, [navigation, session]);

  if (isPending) return <StatusView loading />;
  if (isError && !data) return <StatusView message="Couldn't load sessions." onRetry={() => refetch()} />;
  if (!session) return <Text>Session not found.</Text>;

  function confirmCancel(id: number) {
    Alert.alert('Cancel booking?', 'This removes your booking.', [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => cancel.mutate(id, { onError: () => Alert.alert("Couldn't cancel. Try again.") }),
      },
    ]);
  }

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{session.subject}</Text>
      <Text>{session.tutor}</Text>
      <Text>{session.day} {session.start_time} - {session.end_time}</Text>
      <Text>{session.room}</Text>
      <Text>{session.description}</Text>
      {booking ? (
        <Button title="Cancel booking" color="red" disabled={cancel.isPending} onPress={() => confirmCancel(booking.id)} />
      ) : (
        <Button title="Book this session" onPress={() => navigation.navigate('BookSession', { sessionId: session.id })} />
      )}
    </View>
  );
}