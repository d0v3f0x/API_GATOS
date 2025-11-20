// App.tsx
import 'react-native-gesture-handler';
import React, { useState } from 'react';
import {
  Platform,
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import CatModal from './src/components/CatModal';
import { FavoritesProvider, useFavorites } from './src/context/FavoritesContext';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

/* ============================================================
   TELA INICIAL (HOME)
=============================================================== */
function HomeScreen() {
  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeTitle}>Gerador de Gatos 2000</Text>
      <Text style={styles.homeSubtitle}>Definitivamente alguns dos gatos da internet!</Text>

      <Image
        source={{ uri: 'https://cataas.com/cat?width=300&height=300' }}
        style={styles.homeImage}
      />

      <Text style={styles.homeFooter}>Use o menu lateral para navegar.</Text>

      <StatusBar style="auto" />
    </View>
  );
}

/* ============================================================
   TAB 1 — Gatos Aleatórios
=============================================================== */
function Tab1Screen() {
  const [visible, setVisible] = useState(false);
  const [catImage, setCatImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { addFavorite } = useFavorites();

  const fetchCat = async () => {
    try {
      setLoading(true);

      const url =
        Platform.OS === 'web'
          ? 'https://api.thecatapi.com/v1/images/search'
          : 'https://api.ai-cats.net/v1/cat';

      const response = await fetch(url);
      const data = await response.json();

      const imageUrl = Platform.OS === 'web' ? data[0]?.url : data.url;
      if (!imageUrl) return;

      setCatImage(imageUrl);
      setVisible(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.tabContainer}>
      <Text style={styles.tabTitle}>Gatos Aleatórios</Text>

      <TouchableOpacity style={styles.primaryButton} onPress={fetchCat}>
        <Text style={styles.primaryButtonText}>{loading ? 'Carregando...' : 'Ver gato'}</Text>
      </TouchableOpacity>

      <CatModal
        visible={visible}
        onClose={() => setVisible(false)}
        onFavorite={(img) => {
          addFavorite(img);
          setVisible(false);
        }}
        catImage={catImage || undefined}
      />
    </View>
  );
}

/* ============================================================
  TAB 2 — Favoritos
=============================================================== */
function Tab2Screen() {
  const { favorites, removeFavorite } = useFavorites();

  if (!favorites || favorites.length === 0) {
    return (
      <View style={styles.tabContainer}>
        <Text style={styles.noFavText}>Nenhum favorito ainda...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.tabContainer, { paddingTop: 10 }]}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id} // <--- USAR item.id
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={styles.favoriteCard}>
            <Image
              source={{ uri: item.url }} // <--- USAR item.url
              style={styles.favoriteImage}
            />

            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeFavorite(item.id)} // <--- PASSAR item.id
            >
              <Text style={styles.removeButtonText}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

/* ============================================================
  Tabs inferiores
=============================================================== */
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#694fad' },
        headerTintColor: '#fff',
        tabBarStyle: { backgroundColor: '#694fad' },
        tabBarActiveTintColor: '#fff',
      }}
    >
      <Tab.Screen
        name="Gatos"
        component={Tab1Screen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="paw" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Favoritos"
        component={Tab2Screen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

/* ============================================================
  APP com Drawer + Tabs + Context
=============================================================== */
export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer theme={AppTheme}>
        <Drawer.Navigator
          screenOptions={{
            drawerActiveBackgroundColor: '#694fad',
            drawerActiveTintColor: '#fff',
            drawerStyle: { backgroundColor: '#e7ddff' },
            headerTintColor: '#fff',
            headerStyle: { backgroundColor: '#694fad' },
          }}
        >
          <Drawer.Screen name="Home" component={HomeScreen} />
          <Drawer.Screen name="Explorar" component={Tabs} />
        </Drawer.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}

/* ============================================================
  ESTILOS
=============================================================== */
const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#f5f1ff',
  },
};

const styles = StyleSheet.create({
  /* Home */
  homeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  homeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#694fad',
  },
  homeSubtitle: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
    marginBottom: 20,
  },
  homeImage: {
    width: 260,
    height: 260,
    borderRadius: 12,
    backgroundColor: '#ddd',
    marginBottom: 20,
  },
  homeFooter: {
    fontSize: 14,
    color: '#555',
  },

  /* Tabs */
  tabContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  tabTitle: {
    fontSize: 22,
    marginBottom: 16,
    color: '#694fad',
    fontWeight: 'bold',
  },

  /* Buttons */
  primaryButton: {
    backgroundColor: '#694fad',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
  },

  /* Favoritos */
  favoriteCard: {
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    alignItems: 'center',
    width: 170,
  },
  favoriteImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
    backgroundColor: '#ddd',
  },
  removeButton: {
    marginTop: 5,
    backgroundColor: '#ff4d4d',
    borderRadius: 8,
    padding: 6,
    alignItems: 'center',
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  noFavText: {
    fontSize: 18,
    color: '#444',
  },
});
