import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Cities from './src/Cities/Cities';
import AddCity from './src/AddCity/AddCity';
import Countries from './src/Countries/Countries';
import AddCountry from './src/AddCountry/AddCountry';

const Tab = createBottomTabNavigator();

export default function App() {
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);

  const addCity = (city) => {
    setCities((previousCities) => [
      ...previousCities,
      city,
    ]);
  };

  const addCountry = (country) => {
    setCountries((previousCountries) => [
      ...previousCountries,
      country,
    ]);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: true,
          tabBarActiveTintColor: '#1976D2',
        }}
      >
        <Tab.Screen name="Cities">
          {(props) => (
            <Cities
              {...props}
              route={{
                ...props.route,
                params: { cities },
              }}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="AddCity">
          {(props) => (
            <AddCity
              {...props}
              route={{
                ...props.route,
                params: { addCity },
              }}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Countries">
          {(props) => (
            <Countries
              {...props}
              route={{
                ...props.route,
                params: { countries },
              }}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="AddCountry">
          {(props) => (
            <AddCountry
              {...props}
              route={{
                ...props.route,
                params: { addCountry },
              }}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}