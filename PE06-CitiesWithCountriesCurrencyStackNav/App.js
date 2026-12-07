
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import uuid from 'react-native-uuid';

import Cities from './src/Cities/Cities';
import City from './src/Cities/City';
import AddCity from './src/AddCity/AddCity';
import Countries from './src/Countries/Countries';
import Country from './src/Countries/Country';
import AddCountry from './src/AddCountry/AddCountry';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const stackOptions = {
  headerStyle: {
    backgroundColor: '#1976D2',
  },
  headerTintColor: '#FFFFFF',
};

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
      {
        ...country,
        id: uuid.v4(),
        currencies: [
          {
            name: country.currency,
            info: `Used in ${country.country}`,
          },
        ],
      },
    ]);
  };

  const addCurrency = (countryId, currency) => {
    setCountries((previousCountries) =>
      previousCountries.map((country) =>
        country.id === countryId
          ? {
            ...country,
            currencies: [
              ...country.currencies,
              currency,
            ],
          }
          : country
      )
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: true,
          tabBarActiveTintColor: '#1976D2',
        }}
      >

        <Tab.Screen name="CitiesNav">
          {() => (
            <Stack.Navigator screenOptions={stackOptions}>
              <Stack.Screen name="Cities">
                {(props) => (
                  <Cities
                    {...props}
                    route={{
                      ...props.route,
                      params: {
                        ...props.route.params,
                        cities,
                      },
                    }}
                  />
                )}
              </Stack.Screen>

              <Stack.Screen name="City">
                {(props) => (
                  <City
                    {...props}
                    cities={cities}
                  />
                )}
              </Stack.Screen>
            </Stack.Navigator>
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

        <Tab.Screen name="CountriesNav">
          {() => (
            <Stack.Navigator screenOptions={stackOptions}>
              <Stack.Screen name="Countries">
                {(props) => (
                  <Countries
                    {...props}
                    route={{
                      ...props.route,
                      params: {
                        ...props.route.params,
                        countries,
                      },
                    }}
                  />
                )}
              </Stack.Screen>

              <Stack.Screen name="Country">
                {(props) => (
                  <Country
                    {...props}
                    countries={countries}
                    addCurrency={addCurrency}
                  />
                )}
              </Stack.Screen>
            </Stack.Navigator>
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
