import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen({ navigation }) {
  const userNIS = '234567';
  const userName = 'Akbar Risky Pratama';

  const handleMenuPress = (menu) => {
    console.log('Menu pressed:', menu);
    // Navigasi ke halaman masing-masing menu
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AL-IMAN KEBUMEN</Text>
        <TouchableOpacity style={styles.profileButton}>
          <View style={styles.profileIcon}>
            <Text style={styles.profileIconText}>👤</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* User Info Card */}
      <View style={styles.userInfoCard}>
        <Text style={styles.userNIS}>{userNIS}</Text>
        <Text style={styles.userName}>{userName}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Menu Buttons - Green */}
        <View style={styles.menuSection}>
          <TouchableOpacity
            style={[styles.menuButton, styles.greenButton]}
            onPress={() => handleMenuPress('Tagihan')}
            activeOpacity={0.8}
          >
            <Text style={styles.menuButtonText}>Tagihan</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.greenButton]}
            onPress={() => handleMenuPress('Uang Saku')}
            activeOpacity={0.8}
          >
            <Text style={styles.menuButtonText}>Uang Saku</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.greenButton]}
            onPress={() => handleMenuPress('Histori Transaksi')}
            activeOpacity={0.8}
          >
            <Text style={styles.menuButtonText}>Histori Transaksi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.greenButton]}
            onPress={() => handleMenuPress('Kesanggupan biaya')}
            activeOpacity={0.8}
          >
            <Text style={styles.menuButtonText}>Kesanggupan biaya</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Buttons - Teal */}
        <View style={styles.menuSection}>
          <TouchableOpacity
            style={[styles.menuButton, styles.tealButton]}
            onPress={() => handleMenuPress('Cara bayar spp')}
            activeOpacity={0.8}
          >
            <Text style={styles.menuButtonText}>Cara bayar spp</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuButton, styles.tealButton]}
            onPress={() => handleMenuPress('Cara Bayar uang saku')}
            activeOpacity={0.8}
          >
            <Text style={styles.menuButtonText}>Cara Bayar uang saku</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0E0E0',
  },
  header: {
    backgroundColor: '#00D9A3',
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIconText: {
    fontSize: 20,
  },
  userInfoCard: {
    backgroundColor: '#1A5F6E',
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  userNIS: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  logo: {
    width: 150,
    height: 150,
  },
  menuSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  menuButton: {
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  greenButton: {
    backgroundColor: '#00D9A3',
  },
  tealButton: {
    backgroundColor: '#1A5F6E',
  },
  menuButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
