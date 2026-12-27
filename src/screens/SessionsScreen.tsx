import { useState } from 'react';
import { Button, FlatList, ScrollView, Text, TextInput, View } from 'react-native';
import { SessionCard } from '../components/SessionCard';
import { sessions } from '../data/sessions';
import { filterSessions } from '../utils/filterSessions';
import type { Category } from '../types/tutoring';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

const options = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'] as const;

export function SessionsScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const visible = filterSessions(sessions, query, category);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={{ flex: 1 }}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search subject or tutor"
        style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, margin: 8, padding: 8 }}
      />
      <View>
        <ScrollView horizontal>
          {options.map((o) => (
            <Button key={o} title={o} onPress={() => setCategory(o)} color={o === category ? '#1E1B5E' : '#999'} />
            
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SessionCard session={item} booked={false} onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })} />
        )}
        ListHeaderComponent={<Text style={{ margin: 8 }}>{visible.length} sessions</Text>}
        ListEmptyComponent={<Text style={{ margin: 8 }}>No sessions match your search.</Text>}
      />
    </View>
  );
}