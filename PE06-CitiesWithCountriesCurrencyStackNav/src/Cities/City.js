
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function City({ route, cities }) {
  const cityId = route.params?.cityId;

  const city = cities.find(
    (item) => item.id === cityId
  );

  if (!city) {
    return (
      <View style={styles.container}>
        <Text>City not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cityContainer}>
        <Text style={styles.label}>City Name</Text>
        <Text style={styles.cityName}>
          {city.city}
        </Text>
      </View>

      <View style={styles.cityContainer}>
        <Text style={styles.label}>Country</Text>
        <Text style={styles.countryName}>
          {city.country}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  cityContainer: {
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#1976D2',
  },
  label: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  countryName: {
    fontSize: 20,
    color: '#333333',
  },
});
