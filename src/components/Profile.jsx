import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

import AsyncStorage from '@react-native-async-storage/async-storage';
const Profile = () => {

  const navigation = useNavigation()

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'isLoggedIn']);
      navigation.replace('Login');
    } catch (error) {
      console.log('Error during logout:', error);
    }

  };


  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
          style={styles.profileImage}
        />
        <Text style={styles.nameText}>John Doe</Text>
        <Text style={styles.roleText}>Software Engineer</Text>
      </View>

      {/* Info Section */}
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Employee ID:</Text>
          <Text style={styles.infoValue}>EMP-123</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email:</Text>
          <Text style={styles.infoValue}>john.doe@example.com</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Phone:</Text>
          <Text style={styles.infoValue}>+91 9876543210</Text>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
    alignItems: 'center',
    paddingVertical: responsiveHeight(3),
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: responsiveHeight(3),
  },
  profileImage: {
    width: responsiveWidth(30),
    height: responsiveWidth(30),
    borderRadius: responsiveWidth(15),
    marginBottom: responsiveHeight(1.5),
  },
  nameText: {
    fontSize: responsiveFontSize(2.6),
    fontWeight: 'bold',
    color: '#333',
  },
  roleText: {
    fontSize: responsiveFontSize(2),
    color: '#666',
  },
  infoContainer: {
    width: responsiveWidth(90),
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: responsiveHeight(2.5),
    marginTop: responsiveHeight(2),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: responsiveHeight(1),
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  infoLabel: {
    fontSize: responsiveFontSize(2),
    color: '#555',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: responsiveFontSize(2),
    color: '#333',
  },
  logoutButton: {
    marginTop: responsiveHeight(5),
    backgroundColor: '#e74c3c',
    paddingVertical: responsiveHeight(1.8),
    width: responsiveWidth(80),
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: responsiveFontSize(2.2),
    color: '#fff',
    fontWeight: 'bold',
  },
});
