import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const AuthLoading = () => {
    const navigation = useNavigation();

    useEffect(() => {
        checkLoginStatus();
    }, []);

    const checkLoginStatus = async () => {
        try {
            const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
            const accessToken = await AsyncStorage.getItem('accessToken');
            console.log({ isLoggedIn, accessToken })
            setTimeout(() => {
                if (isLoggedIn === 'true' && accessToken) {
                    navigation.replace('BottomTabNavigation');
                } else {
                    navigation.replace('Login');
                }
            }, 1500);
        } catch (error) {
            console.log('Error checking login status:', error);
            navigation.replace('Login');
        }
    };

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#667eea" />
        </View>
    );
};

export default AuthLoading;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});