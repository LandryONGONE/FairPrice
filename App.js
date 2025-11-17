import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Platform } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import FarmerCatalogScreen from './src/screens/FarmerCatalogScreen';
import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
import CartScreen from './src/screens/CartScreen';
import SearchScreen from './src/screens/SearchScreen';
import { CartProvider } from './src/context/CartContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <StatusBar style="light" translucent={false} backgroundColor="#4CAF50" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#4CAF50',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
              fontSize: 20,
              ...(Platform.OS === 'android' && {
                paddingTop: 10,
              }),
            },
            headerTitleAlign: 'center',
            ...(Platform.OS === 'android' && {
              headerStatusBarHeight: 0,
            }),
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'FairPrice' }}
          />
          <Stack.Screen 
            name="Search" 
            component={SearchScreen} 
            options={{ title: 'Recherche' }}
          />
          <Stack.Screen 
            name="FarmerCatalog" 
            component={FarmerCatalogScreen} 
            options={{ title: 'Catalogue Fermier' }}
          />
          <Stack.Screen 
            name="ProductDetails" 
            component={ProductDetailsScreen} 
            options={{ title: 'Détails du Produit' }}
          />
          <Stack.Screen 
            name="Cart" 
            component={CartScreen} 
            options={{ title: 'Panier' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
