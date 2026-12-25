import { FlatList, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SessionCard } from './src/components/SessionCard';
import { sessions } from './src/data/sessions';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <FlatList
          data={sessions}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <SessionCard session={item} booked={false} onPress={() => {}} />
          )}
          ListHeaderComponent={<Text style={{ margin: 8 }}>{sessions.length} sessions</Text>}
          ListEmptyComponent={<Text style={{ margin: 8 }}>No sessions match your search.</Text>}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}