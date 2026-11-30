# Input

The Cities App allows users to enter city names, country names, and currencies through text input fields. The original AddCity screen accepts a city name and its country, while the new AddCountry screen accepts a country name and its currency. Users submit their information by pressing the corresponding button.

# Process

The application uses React Native and React Navigation to manage four bottom navigation tabs. The useState hook maintains separate arrays for cities and countries. When users add a country, the application validates the input, removes unnecessary whitespace, updates the countries array, clears the input fields, and navigates to the Countries screen.

# Output

The Cities and Countries screens display their respective records. The Countries screen uses FlatList to present each country and its currency. When no countries exist, an empty message appears. I tested the application on my iPhone using Expo Go and successfully added multiple country records. All four navigation tabs displayed correctly.