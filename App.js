
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  StatusBar
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// Destination data
const destinations = [
  {
    id: '1',
    name: 'Paris',
    country: 'France',
    emoji: '🗼',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600',
    description: 'Explore the Eiffel Tower and beautiful streets of Paris.'
  },
  {
    id: '2',
    name: 'Bali',
    country: 'Indonesia',
    emoji: '🏝️',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600',
    description: 'Enjoy tropical beaches and peaceful landscapes.'
  },
  {
    id: '3',
    name: 'London',
    country: 'United Kingdom',
    emoji: '🎡',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600',
    description: 'Discover famous landmarks and city attractions.'
  },
  {
    id: '4',
    name: 'Switzerland',
    country: 'Europe',
    emoji: '🏔️',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600',
    description: 'Experience beautiful mountains and snowy views.'
  },
  {
    id: '5',
    name: 'Tokyo',
    country: 'Japan',
    emoji: '🏙️',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600',
    description: 'Experience modern architecture and Japanese culture.'
  },
  {
    id: '6',
    name: 'Maldives',
    country: 'Indian Ocean',
    emoji: '🌊',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600',
    description: 'Relax beside crystal-clear water and beautiful beaches.'
  }
];

// Home Screen
function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.homeTitle}>Travel Explorer</Text>

      <Text style={styles.homeSubtitle}>
        Discover beautiful places around the world.
      </Text>

      <Text style={styles.homeEmoji}>🌍 ✈️</Text>

      <Text style={styles.homeDescription}>
        Your next adventure starts here!
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Explore')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

// Explore Screen
function ExploreScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const filteredDestinations = destinations.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.exploreContainer}>

      <Text style={styles.exploreTitle}>Explore Places ✈️</Text>

      <Text style={styles.exploreSubtitle}>
        Find your next favourite destination.
      </Text>
      <TouchableOpacity
  style={styles.profileButton}
  onPress={() => navigation.navigate('Profile')}
>
  <Text style={styles.profileButtonText}>
    👤 My Profile
  </Text>
</TouchableOpacity>

      <TextInput
        style={styles.searchInput}
        placeholder="Search destinations..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredDestinations}
        keyExtractor={item => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.gridRow}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No destinations found.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Details', { destination: item })
            }
          >
            <Image
              source={{ uri: item.image }}
              style={styles.cardImage}
            />

            <Text style={styles.cardEmoji}>{item.emoji}</Text>

            <Text style={styles.cardName}>{item.name}</Text>

            <Text style={styles.cardCountry}>{item.country}</Text>

          </TouchableOpacity>
        )}
      />

    </View>
  );
}

// Destination Details Screen
function DetailsScreen({ route, navigation }) {
  const { destination } = route.params;

  return (
    <View style={styles.detailsContainer}>

      <Image
        source={{ uri: destination.image }}
        style={styles.detailsImage}
      />

      <Text style={styles.detailsTitle}>
        {destination.emoji} {destination.name}
      </Text>

      <Text style={styles.detailsCountry}>
        {destination.country}
      </Text>

      <Text style={styles.detailsDescription}>
        {destination.description}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>

    </View>
  );
}

// Main Application

// Profile Screen
function ProfileScreen({ navigation }) {
  return (
    <View style={styles.profileContainer}>

      <Text style={styles.profileTitle}>My Profile</Text>

      <View style={styles.profileCircle}>
        <Text style={styles.profileEmoji}>👩🏻</Text>
      </View>

      <Text style={styles.profileName}>Travel Explorer</Text>

      <Text style={styles.profileEmail}>
        explorer@example.com
      </Text>

      <View style={styles.profileCard}>
        <Text style={styles.profileInfo}>🌍  My Trips</Text>
        <Text style={styles.profileInfo}>❤️  Favourite Places</Text>
        <Text style={styles.profileInfo}>⚙️  Settings</Text>
        <Text style={styles.profileInfo}>📞  Contact Us</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Explore')}
      >
        <Text style={styles.buttonText}>Explore Destinations</Text>
      </TouchableOpacity>

    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >

        <Stack.Screen name="Home" component={HomeScreen} />

        <Stack.Screen name="Explore" component={ExploreScreen} />

        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({

  homeContainer: {
    flex: 1,
    backgroundColor: '#F5F0E8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  homeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#174C43',
  },

  homeSubtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginTop: 15,
  },

  homeEmoji: {
    fontSize: 70,
    marginVertical: 35,
  },

  homeDescription: {
    fontSize: 17,
    color: '#174C43',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#174C43',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  exploreContainer: {
    flex: 1,
    backgroundColor: '#F5F0E8',
    paddingTop: 55,
    paddingHorizontal: 18,
  },

  exploreTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#174C43',
  },

  exploreSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    fontSize: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E3E0D8',
  },

  grid: {
    paddingBottom: 30,
  },

  gridRow: {
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 16,
    padding: 9,
    elevation: 3,
  },

  cardImage: {
    width: '100%',
    height: 115,
    borderRadius: 10,
  },

  cardEmoji: {
    fontSize: 18,
    marginTop: 8,
  },

  cardName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#174C43',
    marginTop: 3,
  },

  cardCountry: {
    fontSize: 12,
    color: '#777',
    marginTop: 3,
    marginBottom: 5,
  },

  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#777',
    marginTop: 30,
  },

  detailsContainer: {
    flex: 1,
    backgroundColor: '#F5F0E8',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
  },

  detailsImage: {
    width: '100%',
    height: 280,
    borderRadius: 18,
  },

  detailsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#174C43',
    marginTop: 25,
  },

  detailsCountry: {
    fontSize: 16,
    color: '#777',
    marginTop: 8,
  },

  detailsDescription: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginVertical: 25,
    lineHeight: 24,
  },

  profileButton: {
    backgroundColor: '#174C43',
    padding: 12,
    borderRadius: 10,
    alignSelf: 'flex-end',
    marginBottom: 15,
  },

  profileButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  profileContainer: {
    flex: 1,
    backgroundColor: '#F5F0E8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  profileTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#174C43',
    marginBottom: 30,
  },

  profileCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#DCE9E2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileEmoji: {
    fontSize: 55,
  },

  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#174C43',
    marginTop: 15,
  },

  profileEmail: {
    color: '#777',
    marginTop: 5,
  },

  profileCard: {
    width: '100%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginVertical: 25,
  },

  profileInfo: {
    fontSize: 16,
    color: '#174C43',
    paddingVertical: 13,
  },


});