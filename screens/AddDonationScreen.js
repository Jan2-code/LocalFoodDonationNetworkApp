import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { useFoods } from '../context/FoodsContext';

export default function AddDonationScreen({ navigation }) {
  const { addFood } = useFoods();
  const [foodName, setFoodName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [type, setType] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    if (!foodName || !quantity || !type || !expiryDate) {
      Alert.alert('Missing fields', 'Please fill in all required fields.');
      return;
    }
    addFood({ foodName, quantity, type, expiryDate, notes });
    Alert.alert('Success', 'Donation submitted!', [
      { text: 'OK', onPress: () => navigation.navigate('Home') },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Donation</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <Field
          label="Food Name"
          value={foodName}
          onChangeText={setFoodName}
          placeholder="e.g. Pizza"
        />
        <Field
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          placeholder="e.g. 10 packs"
        />
        <Field
          label="Type"
          value={type}
          onChangeText={setType}
          placeholder="e.g. Veg / Non-veg"
        />
        <Field
          label="Expiry Date"
          value={expiryDate}
          onChangeText={setExpiryDate}
          placeholder="e.g. 2025-12-31 or 2 hrs"
        />
        <Field
          label="Notes (Optional)"
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything pickup teams should know"
          multiline
        />

        <TouchableOpacity style={styles.submit} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit Donation</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkRow}
          onPress={() => navigation.navigate('PickupSchedule')}
        >
          <Text style={styles.linkText}>View Scheduled Pickups →</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, multiline, ...props }) {
  return (
    <View style={styles.field}>
      <TextInput
        placeholder={label}
        style={[styles.input, multiline && styles.inputMultiline]}
        multiline={multiline}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.card },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  form: {
    padding: 20,
  },
  field: { marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 14,
    fontSize: 14,
    backgroundColor: colors.card,
  },
  inputMultiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  submit: {
    backgroundColor: colors.text,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: colors.card,
    fontWeight: 'bold',
    fontSize: 15,
  },
  linkRow: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: colors.primary,
    fontWeight: '600',
  },
});
