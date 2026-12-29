import { Button, Text, View } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';

export function ProfileScreen() {
  const { session } = useAuth();
  const queryClient = useQueryClient();

  async function logout() {
    await signOut();
    queryClient.clear();
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text>{session?.user.email}</Text>
      <Button title="Log out" onPress={logout} />
    </View>
  );
}