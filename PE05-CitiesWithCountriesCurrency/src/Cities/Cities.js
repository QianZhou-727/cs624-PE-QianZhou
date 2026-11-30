
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';

import CenterMessage from '../components/CenterMessage';

const Cities = ({ route, navigation }) => {
  const cities = route.params?.cities || [];

  if (cities.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <CenterMessage message="No saved cities!" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {cities.map((city) => (
        <TouchableWithoutFeedback
          key={city.id}
          onPress={() => {
            // City detail navigation will be added later.
          }}
        >
          <View style={styles.cityContainer}>
            <Text style={styles.cityName}>{city.city}</Text>
            <Text style={styles.countryName}>{city.country}</Text>
          </View>
        </TouchableWithoutFeedback>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  cityContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  cityName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  countryName: {
    fontSize: 14,
    color: '#757575',
    marginTop: 5,
  },
});

export default Cities;
