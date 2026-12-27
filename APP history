import { useState } from 'react';
import { Button, FlatList, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SessionCard } from './src/components/SessionCard';
import { sessions } from './src/data/sessions';
import type { Category } from './src/types/tutoring';
import { filterSessions } from './src/utils/filterSessions';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const visible = filterSessions(sessions, query, category);
  const options = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'] as const;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search subject or tutor"
          style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, margin: 8, padding: 8 }}
        />
        <View>
          <ScrollView horizontal>
            {options.map((o) => (
              <Button
                key={o}
                title={o}
                onPress={() => setCategory(o)}
                color={o === category ? '#373296' : '#999'}
              />
            ))}
          </ScrollView>
        </View>
        <FlatList
          data={visible}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <SessionCard session={item} booked={false} onPress={() => {}} />
          )}
          ListHeaderComponent={<Text style={{ margin: 8 }}>{visible.length} sessions</Text>}
          ListEmptyComponent={<Text style={{ margin: 8 }}>No sessions match your search.</Text>}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
