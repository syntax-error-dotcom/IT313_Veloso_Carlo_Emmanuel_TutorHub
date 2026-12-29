import { Button, FlatList, ScrollView, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { useFilterStore } from '@/store/useFilterStore';
import { filterSessions } from '@/utils/filterSessions';
import type { RootStackParamList } from '@/navigation/types';

const options = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'] as const;

export function SessionsScreen() {
  const { data, isPending, isError, refetch, isRefetching } = useSessions();
  const { data: bookings } = useBookings();
  const sessions = data ?? [];
  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clear = useFilterStore((s) => s.clear);
  const visible = filterSessions(sessions, query, category);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  if (isPending) return <StatusView loading />;
  if (isError && !data) return <StatusView message="Couldn't load sessions." onRetry={() => refetch()} />;

  return (
    <View style={{ flex: 1 }}>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search subject or tutor"
        style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, margin: 8, padding: 8 }} />
      <View>
        <ScrollView horizontal>
          {options.map((o) => (
            <Button key={o} title={o} onPress={() => setCategory(o)} color={o === category ? '#1E1B5E' : '#999'} />
          ))}
        </ScrollView>
      </View>
      <Button title="Clear" onPress={clear} />
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        renderItem={({ item }) => (
          <SessionCard session={item}
            booked={!!bookings?.some((b) => b.session_id === item.id)}
            onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })} />
        )}
        ListHeaderComponent={<Text style={{ margin: 8 }}>{visible.length} sessions</Text>}
        ListEmptyComponent={<Text style={{ margin: 8 }}>No sessions match your search.</Text>}
      />
    </View>
  );
}