import { useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '@/components/FormField';
import { signUp } from '@/services/authApi';
import type { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email.');
    if (password.length < 6) return setError('Password needs at least 6 characters.');
    if (confirm !== password) return setError("Passwords don't match.");
    setError('');
    setBusy(true);
    try {
      await signUp(email.trim(), password);
    } catch (e) {
      console.log('REGISTER ERROR:', e);
  setError("Couldn't create the account. wait for it ");
  setBusy(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      <FormField label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <FormField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <FormField label="Confirm Password" value={confirm} onChangeText={setConfirm} secureTextEntry />
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
      <Button title="Register" onPress={submit} disabled={busy} />
    </ScrollView>
  );
}
