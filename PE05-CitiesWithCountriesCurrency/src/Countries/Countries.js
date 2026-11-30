import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function Countries({ route }) {
  const countries = route.params?.countries || [];

  if (countries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No saved countries!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={countries}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.countryContainer}>
            <Text style={styles.countryName}>
              {item.country}
            </Text>
            <Text style={styles.currency}>
              {item.currency}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#F2F2F2',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 18,
    padding: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#1976D2',
  },
  countryContainer: {
    padding: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#1976D2',
  },
  countryName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  currency: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
});