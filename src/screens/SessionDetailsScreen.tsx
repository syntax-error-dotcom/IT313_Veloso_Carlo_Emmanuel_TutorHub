import { useLayoutEffect } from 'react';
import { Alert, Button, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusView } from '@/components/StatusView';
import { useBookings, useCancelBooking, useCheckIn } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { getPosition } from '@/services/devices';
import { distanceM } from '@/utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { data, isPending, isError, refetch } = useSessions();
  const { data: bookings } = useBookings();
  const cancel = useCancelBooking();
  const check = useCheckIn();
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

  async function handleCheckIn(id: number, lat: number, lng: number) {
    try {
      const here = await getPosition();
      if (!here) return Alert.alert('Location needed', 'Allow location to check in.');
      const meters = distanceM(here.latitude, here.longitude, lat, lng);
      if (meters > 200) return Alert.alert('Too far', `You are ${Math.round(meters)} m away.`);
      check.mutate(id, { onError: () => Alert.alert("Couldn't check in.") });
    } catch {
      Alert.alert("Couldn't get your location.");
    }
  }

  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{session.subject}</Text>
      <Text>{session.tutor}</Text>
      <Text>{session.day} {session.start_time} - {session.end_time}</Text>
      <Text>{session.room}</Text>
      <Text>{session.description}</Text>
      {booking && (booking.checked_in
        ? <Text style={{ color: 'green' }}>✓ Checked in</Text>
        : <Button title="Check in" disabled={check.isPending} onPress={() => handleCheckIn(booking.id, session.lat, session.lng)} />
      )}
      {booking ? (
        <Button title="Cancel booking" color="red" disabled={cancel.isPending} onPress={() => confirmCancel(booking.id)} />
      ) : (
        <Button title="Book this session" onPress={() => navigation.navigate('BookSession', { sessionId: session.id })} />
      )}
    </View>
  );
}
