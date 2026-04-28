import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { Image } from 'react-native';
import { fonts } from '../theme/fonts';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

export default function AuthScreen({ navigation }) {
  const { setUser } = useAuth();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const isSignIn = mode === 'signin';

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter email and password.');
      return;
    }
    if (!isSignIn && !agreed) {
      Alert.alert('Terms', 'Please agree to Terms of Service and Privacy Policy.');
      return;
    }

    setLoading(true);
    try {
      if (isSignIn) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      setUser({ email });
      navigation.replace('Main');
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.card }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.brand}>Local Food Donation Network</Text>
        </View>

        <Text style={styles.title}>{isSignIn ? 'Sign In' : 'Sign Up'}</Text>
        <Text style={styles.subtitle}>
          {isSignIn
            ? 'Hi there! Nice to see you again.'
            : 'Create an account to get started.'}
        </Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="example@email.com"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Your password"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {!isSignIn && (
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setAgreed(!agreed)}
          >
            <Ionicons
              name={agreed ? 'checkbox' : 'square-outline'}
              size={22}
              color={colors.primary}
            />
            <Text style={styles.checkboxText}>
              I agree to the{' '}
              <Text style={styles.link}>Terms of Service</Text> and{' '}
              <Text style={styles.link}>Privacy Policy</Text>
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.primaryButton, loading && { opacity: 0.7 }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.card} />
          ) : (
            <Text style={styles.primaryButtonText}>
              {isSignIn ? 'Sign In' : 'Continue'}
            </Text>
          )}
        </TouchableOpacity>

        {isSignIn && (
          <>
            <Text style={styles.orText}>or sign in with your social profiles</Text>
            <View style={styles.socialRow}>
              <TouchableOpacity style={[styles.socialBtn, styles.googleBtn]}>
                <FontAwesome name="google" size={18} color="#DB4437" />
                <Text style={styles.googleText}>Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.socialBtn, styles.facebookBtn]}>
                <FontAwesome name="facebook" size={18} color={colors.card} />
                <Text style={styles.facebookText}>Facebook</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        <View style={styles.footerRow}>
          {isSignIn ? (
            <>
              <TouchableOpacity>
                <Text style={styles.footerMuted}>Forgot Password?</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setMode('signup')}>
                <Text style={styles.link}>Sign Up</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.haveAccount}>
              <Text style={styles.footerMuted}>Have an Account? </Text>
              <TouchableOpacity onPress={() => setMode('signin')}>
                <Text style={styles.link}>Sign In</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, paddingBottom: 40 },
  logoContainer: { alignItems: 'center', marginBottom: 24 },
  logoImage: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  brand: { fontSize: 12, color: colors.textMuted, fontFamily: fonts.regular },
  title: { fontSize: 26, fontFamily: fonts.bold, color: colors.text, marginBottom: 4 },
  subtitle: { fontSize: 13, color: colors.textMuted, marginBottom: 20, fontFamily: fonts.regular },
  label: { fontSize: 13, color: colors.text, marginBottom: 6, marginTop: 8, fontFamily: fonts.semibold },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: colors.card,
  },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  checkboxText: { flex: 1, fontSize: 12, color: colors.textMuted, marginLeft: 8 },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  primaryButtonText: { color: colors.card, fontWeight: 'bold', fontSize: 15 },
  orText: {
    textAlign: 'center',
    color: colors.textMuted,
    marginVertical: 18,
    fontSize: 12,
  },
  socialRow: { flexDirection: 'row', justifyContent: 'space-between' },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  googleBtn: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  googleText: { color: colors.text, fontWeight: '600', marginLeft: 8 },
  facebookBtn: { backgroundColor: colors.facebook },
  facebookText: { color: colors.card, fontWeight: '600', marginLeft: 8 },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  footerMuted: { color: colors.textMuted, fontSize: 13 },
  link: { color: colors.primary, fontWeight: '600', fontSize: 13 },
  haveAccount: { flexDirection: 'row', flex: 1, justifyContent: 'center' },
});
