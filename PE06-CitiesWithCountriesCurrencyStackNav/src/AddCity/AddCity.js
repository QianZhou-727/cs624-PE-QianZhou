
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import uuid from 'react-native-uuid';

const AddCity = ({ route, navigation }) => {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');

  const submit = () => {
    if (!city.trim() || !country.trim()) {
      Alert.alert('Error', 'Please enter a city and country.');
      return;
    }

    const newCity = {
      id: uuid.v4(),
      city: city.trim(),
      country: country.trim(),
    };

    if (route.params?.addCity) {
      route.params.addCity(newCity);
    }

    setCity('');
    setCountry('');

    navigation.navigate('CitiesNav', {
      screen: 'Cities',
  });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cities</Text>

      <TextInput
        style={styles.input}
        placeholder="City name"
        value={city}
        onChangeText={setCity}
      />

      <TextInput
        style={styles.input}
        placeholder="Country name"
        value={country}
        onChangeText={setCountry}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submit}
      >
        <Text style={styles.buttonText}>Add City</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 12,
    borderRadius: 4,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#555555',
    padding: 15,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AddCity;
