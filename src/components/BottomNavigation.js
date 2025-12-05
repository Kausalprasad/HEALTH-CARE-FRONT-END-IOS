import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function BottomNavigation({ navigation, activeScreen = 'Home' }) {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity 
        style={styles.navItem}
        onPress={() => navigation.navigate('DashboardScreen')}
      >
        <Image
          source={require('../../assets/Dashoabdicons/home.png')}
          style={styles.navIcon}
        />
        <Text style={[styles.navText, activeScreen === 'Home' && { color: '#7475B4' }]}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => navigation.navigate('')}
      >
        <Image
          source={require('../../assets/Dashoabdicons/dashboad.png')}
          style={styles.navIcon}
        />
        <Text style={[styles.navText, activeScreen === 'Dashboard' && { color: '#7475B4' }]}>
          Dashboard
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => navigation.navigate('LoginVaultId')}
      >
        <Image
          source={require('../../assets/Dashoabdicons/Vector.png')}
          style={styles.navIcon}
        />
        <Text style={[styles.navText, activeScreen === 'Vault' && { color: '#7475B4' }]}>
          Vault
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
bottomNav: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  paddingVertical: 20,

  // Only Border
  borderTopWidth: 1,
  borderTopColor: '#d9d9d9',

  backgroundColor: '#fff',
},

  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  navText: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#999',
    marginTop: 4,
  },
});

