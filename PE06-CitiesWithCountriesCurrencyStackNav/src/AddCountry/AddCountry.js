import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function AddCountry({ navigation, route }) {
  const [country, setCountry] = useState('');
  const [currency, setCurrency] = useState('');

  const submit = () => {
    if (!country.trim() || !currency.trim()) {
      return;
    }

    route.params.addCountry({
      country: country.trim(),
      currency: currency.trim(),
    });

    setCountry('');
    setCurrency('');

    navigation.navigate('CountriesNav', {
      screen: 'Countries',
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Countries</Text>

      <TextInput
        style={styles.input}
        placeholder="Country Name"
        placeholderTextColor="#666"
        value={country}
        onChangeText={setCountry}
      />

      <TextInput
        style={styles.input}
        placeholder="Currency"
        placeholderTextColor="#666"
        value={currency}
        onChangeText={setCurrency}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submit}
      >
        <Text style={styles.buttonText}>
          Add Country
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#1976D2',
    padding: 20,
  },
  heading: {
    fontSize: 32,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    color: '#222',
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    borderRadius: 3,
  },
  button: {
    backgroundColor: '#666',
    padding: 15,
    borderRadius: 3,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
});