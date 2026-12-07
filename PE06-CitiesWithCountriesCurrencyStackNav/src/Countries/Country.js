
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

export default function Country({
  route,
  countries,
  addCurrency,
}) {
  const countryId = route.params?.countryId;

  const country = countries.find(
    (item) => item.id === countryId
  );

  const [currencyName, setCurrencyName] = useState('');
  const [currencyInfo, setCurrencyInfo] = useState('');

  const submit = () => {
    if (!currencyName.trim() || !currencyInfo.trim()) {
      return;
    }

    addCurrency(countryId, {
      name: currencyName.trim(),
      info: currencyInfo.trim(),
    });

    setCurrencyName('');
    setCurrencyInfo('');
  };

  if (!country) {
    return (
      <View style={styles.container}>
        <Text>Country not found.</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={country.currencies || []}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.currencyContainer}>
            <Text style={styles.currencyName}>
              {item.name}
            </Text>
            <Text style={styles.currencyInfo}>
              {item.info}
            </Text>
          </View>
        )}
      />

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Currency name"
          placeholderTextColor="#D6E8FA"
          value={currencyName}
          onChangeText={setCurrencyName}
        />

        <TextInput
          style={styles.input}
          placeholder="Currency info"
          placeholderTextColor="#D6E8FA"
          value={currencyInfo}
          onChangeText={setCurrencyInfo}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={submit}
        >
          <Text style={styles.buttonText}>
            Add Currency
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  currencyContainer: {
    padding: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#1976D2',
  },
  currencyName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  currencyInfo: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  form: {
    backgroundColor: '#1976D2',
  },
  input: {
    padding: 15,
    color: 'white',
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF',
  },
  button: {
    padding: 15,
    backgroundColor: '#1565C0',
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
