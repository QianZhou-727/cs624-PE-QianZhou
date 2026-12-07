
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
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
        <TouchableOpacity
          key={city.id}
          style={styles.cityContainer}
          activeOpacity={0.7}
          onPress={() =>
            navigation.navigate('City', {
              cityId: city.id,
            })
          }
        >
          <Text style={styles.cityName}>
            {city.city}
          </Text>
          <Text style={styles.countryName}>
            {city.country}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  cityContainer: {
    padding: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#1976D2',
  },
  cityName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222',
  },
  countryName: {
    fontSize: 16,
    color: '#666666',
    marginTop: 5,
  },
});

export default Cities;
