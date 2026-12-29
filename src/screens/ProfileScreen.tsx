import { Alert, Button, Image, Linking, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';
import { useProfileStore } from '@/store/useProfileStore';

export function ProfileScreen() {
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const photo = useProfileStore((s) => s.photos[userId]);
  const setPhoto = useProfileStore((s) => s.setPhoto);

  const queryClient = useQueryClient();

  async function logout() {
    await signOut();
    queryClient.clear();
  }

  async function pick(useCamera: boolean) {
    if (useCamera) {
      const p = await ImagePicker.requestCameraPermissionsAsync();
      if (!p.granted) {
        return Alert.alert(
          'Camera not allowed',
          'Allow camera access to take a photo.',
          p.canAskAgain
            ? undefined
            : [{ text: 'Cancel' }, { text: 'Open Settings', onPress: () => Linking.openSettings() }],
        );
      }
    }
    const options: ImagePicker.ImagePickerOptions = {
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
    };
    const result = useCamera
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);
    if (!result.canceled) setPhoto(userId, result.assets[0].uri);
  }

  return (
    <View style={{ padding: 26, gap: 12 }}>
      {photo && <Image source={{ uri: photo }} style={{ width: 120, height: 120, borderRadius: 60 }} />}
      <Button title="Choose photo" onPress={() => pick(false)} />
      <Button title="Take photo" onPress={() => pick(true)} />
      <Text>{session?.user.email ?? 'Profile here'}</Text>
      <Button title="Log out" color="red" onPress={logout} />
    </View>
  );
}
