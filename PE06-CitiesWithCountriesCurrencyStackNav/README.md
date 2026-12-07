
# Input

The application allows users to enter city names, country names, currency names, and currency descriptions through text input fields. Users interact with four bottom navigation tabs: CitiesNav, AddCity, CountriesNav, and AddCountry. Required input fields are validated before new records are added.

# Process

The application uses React Native and React Navigation to combine bottom tab navigation with nested stack navigators. React's useState hook manages city and country data. Unique identifiers distinguish individual records. When users select a city or country, the corresponding identifier is passed to the detail screen. Additional currency information is stored within the selected country's currency list, and the interface updates automatically.

# Output

The application displays city lists, country lists, city details, and currency information. Users can navigate between list and detail screens using stack navigation. Customized styles provide consistent colors and readable layouts. The application also displays currencies used or not used in a selected country.

## Screenshots

### Figure 1. Initial Screen with Four Tabs

<img src="screenshot/01-InitialScreen.jpg" width="300">

### Figure 2. Add Country

<img src="screenshot/02-AddCountry.jpg" width="300">

### Figure 3. Countries Stack

<img src="screenshot/03-Countries.jpg" width="300">

### Figure 4. Country Stack with Currency Information

<img src="screenshot/04-CountryCurrency.jpg" width="300">

### Figure 5. Add City

<img src="screenshot/05-AddCity.jpg" width="300">

### Figure 6. Cities Stack

<img src="screenshot/06-Cities.jpg" width="300">

### Figure 7. City Detail Screen

<img src="screenshot/07-CityDetail.jpg" width="300">
