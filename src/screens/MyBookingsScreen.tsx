import { FlatList, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';

export function MyBookingsScreen() {
  const bookings = useBookings();
  const sessions = useSessions();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  if (bookings.isPending || sessions.isPending) return <StatusView loading />;
  if (bookings.isError && !bookings.data)
    return <StatusView message="Couldn't load bookings." onRetry={() => bookings.refetch()} />;

  const booked = (sessions.data ?? []).filter((s) => bookings.data?.some((b) => b.session_id === s.id));

  return (
    <FlatList
      data={booked}
      keyExtractor={(item) => String(item.id)}
      refreshing={bookings.isRefetching}
      onRefresh={() => bookings.refetch()}
      renderItem={({ item }) => (
        <SessionCard session={item} booked
          onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })} />
      )}
      ListEmptyComponent={<Text style={{ padding: 16 }}>No bookings yet.</Text>}
    />
  );
}