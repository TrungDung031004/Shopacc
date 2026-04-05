import { router } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const GAMES = [
  { 
    id: 'hsr', 
    name: 'Honkai Star Rail', 
    image: require('../assets/images/HSR.png') 
  },
  { 
    id: 'zzz', 
    name: 'Zenless Zone Zero', 
    image: require('../assets/images/ZZZ.png') 
  },
  { 
    id: 'ww', 
    name: 'Wuthering Waves', 
    image: require('../assets/images/WW.png') 
  },
];

export default function SelectGameScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>SELECT GAME</Text>
      
      <ScrollView contentContainerStyle={styles.list}>
        {GAMES.map((game) => (
          <TouchableOpacity 
            key={game.id} 
            style={styles.gameCard}
            onPress={() => router.push({ 
              pathname: '/shop', 
              params: { gameName: game.name } 
            })}
          >
            <Image source={game.image} style={styles.icon} />
            
            <View style={styles.textContainer}>
              <Text style={styles.gameName}>{game.name}</Text>
              <Text style={styles.viewShop}>View Shop ➔</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    paddingTop: 50 
  },
  header: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 30,
    letterSpacing: 2,
    color: '#333'
  },
  list: { 
    padding: 20 
  },
  gameCard: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginBottom: 20, 
    borderRadius: 20, 
    alignItems: 'center', 
    padding: 15, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f0f0f0'
  },
  icon: { 
    width: 80, 
    height: 80, 
    borderRadius: 15 
  },
  textContainer: {
    marginLeft: 20,
    flex: 1
  },
  gameName: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  viewShop: {
    color: '#007AFF',
    marginTop: 5,
    fontSize: 14,
    fontWeight: '600'
  }
});