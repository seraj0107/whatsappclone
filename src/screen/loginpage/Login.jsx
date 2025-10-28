import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import * as Animatable from 'react-native-animatable';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { hrm_app } from '@env'

import { hrm_app } from '@env'


const { width, height } = Dimensions.get('window');

const Login = (setIsLoggedIn) => {
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [idFocused, setIdFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigation = useNavigation();

    const handleLogin = async () => {
        if (!id.trim() || !password.trim()) {
            Alert.alert("Validation Error", "Please enter both ID and Password");
            return;
        }
        try {
            const response = await axios.post(`${hrm_app}/auth/login`, {
                employeeCode: id,
                password: password,
            });

            console.log('show the response data ', response);

            const setCookieHeader = response?.headers?.['set-cookie'];

            if (setCookieHeader && setCookieHeader.length > 0) {
                console.log("All cookies:", setCookieHeader);

                let accessToken = null;
                let refreshToken = null;


                for (const cookie of setCookieHeader) {
                    if (cookie.includes('accessToken=')) {

                        const accessTokenMatch = cookie.match(/accessToken=([^;]+)/);
                        if (accessTokenMatch) {
                            accessToken = decodeURIComponent(accessTokenMatch[1]);
                            console.log("Found accessToken:", accessToken);
                        }
                    }
                    if (cookie.includes('refreshToken=')) {

                        const refreshTokenMatch = cookie.match(/refreshToken=([^;]+)/);
                        if (refreshTokenMatch) {
                            refreshToken = decodeURIComponent(refreshTokenMatch[1]);
                            console.log("Found refreshToken:", refreshToken);
                        }
                    }
                }

                if (accessToken) {
                    await AsyncStorage.setItem('accessToken', accessToken);
                    await AsyncStorage.setItem('isLoggedIn', 'true');
                    console.log("✅ Access token stored successfully");
                    if (refreshToken) {
                        await AsyncStorage.setItem('refreshToken', refreshToken);
                        console.log("✅ Refresh token stored successfully");
                    }
                    navigation.navigate('BottomTabNavigation')



                } else {
                    console.log("⚠️ Access token not found in cookies");
                }
            } else {
                console.log("⚠️ No set-cookie header found in response.");
            }
        } catch (error) {
            console.log('Something went wrong', error);
            Alert.alert("Login Failed", error.response?.data?.message || "An error occurred during login");
        }
    };


    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <LinearGradient
                colors={['#667eea', '#764ba2', '#667eea']}
                style={styles.background}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                pointerEvents="box-none"
            >
                <Animatable.View
                    animation="pulse"
                    iterationCount="infinite"
                    duration={2000}
                    style={styles.floatingCircle1}
                />
                <Animatable.View
                    animation="pulse"
                    iterationCount="infinite"
                    duration={2000}
                    delay={1000}
                    style={styles.floatingCircle2}
                />
                <Animatable.View
                    animation="bounceInDown"
                    duration={1500}
                    style={styles.header}
                >
                    <Animatable.View
                        animation="rubberBand"
                        duration={2000}
                        delay={1000}
                    >
                        <Icon name="person-circle" size={80} color="#fff" />
                    </Animatable.View>
                    <Animatable.Text
                        animation="fadeInDown"
                        duration={1000}
                        delay={300}
                        style={styles.welcomeText}
                    >
                        Welcome Back! 👋
                    </Animatable.Text>
                    <Animatable.Text
                        animation="fadeInUp"
                        duration={1000}
                        delay={500}
                        style={styles.subtitle}
                    >
                        Please sign in to continue
                    </Animatable.Text>
                </Animatable.View>
                <Animatable.View
                    animation="fadeInUp"
                    duration={1000}
                    delay={700}
                    style={styles.formContainer}
                >
                    {/* ID Input */}
                    <Animatable.View
                        animation={idFocused ? "pulse" : undefined}
                        duration={500}
                        style={styles.passwordContainer}
                    >
                        <Text style={styles.label}>User ID</Text>
                        <View>
                            <Icon
                                name="person-outline"
                                size={20}
                                color={idFocused ? "#667eea" : "#666"}
                                style={styles.inputIcon1}
                            />
                            <TextInput
                                placeholder="Enter your ID"
                                placeholderTextColor="#999"
                                style={[
                                    styles.inputContainer,
                                    idFocused && styles.inputContainerFocused,
                                    styles.input
                                ]}
                                value={id}
                                onChangeText={setId}
                                onFocus={() => {
                                    setIdFocused(true);
                                    setPasswordFocused(false);
                                }}
                                onBlur={() => setIdFocused(false)}
                            />
                        </View>
                    </Animatable.View>
                    {/* Password Input */}
                    <Animatable.View
                        animation={passwordFocused ? "pulse" : undefined}
                        duration={500}
                        style={styles.passwordContainer}
                    >
                        <Text style={styles.label}>Password</Text>
                        <View>
                            <Icon
                                name="lock-closed-outline"
                                size={20}
                                color={passwordFocused ? "#667eea" : "#666"}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                placeholder="Enter your Password"
                                placeholderTextColor="#999"
                                secureTextEntry={!showPassword}
                                style={[
                                    styles.inputContainer,
                                    passwordFocused && styles.inputContainerFocused,
                                    styles.input
                                ]}
                                value={password}
                                onChangeText={setPassword}
                                onFocus={() => {
                                    setPasswordFocused(true);
                                    setIdFocused(false);
                                }}
                                onBlur={() => setPasswordFocused(false)}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.eyeIcon}
                            >
                                <Icon
                                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                                    size={20}
                                    color="#666"
                                />
                            </TouchableOpacity>
                        </View>
                    </Animatable.View>
                    {/* Forgot Password */}
                    <Animatable.View
                        animation="fadeIn"
                        duration={1000}
                        delay={1200}
                    >
                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                        </TouchableOpacity>
                    </Animatable.View>
                    {/* Login Button */}
                    <Animatable.View
                        animation="pulse"
                        iterationCount="infinite"
                        duration={2000}
                        delay={1500}
                        style={styles.buttonContainer}
                    >
                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleLogin}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={['#667eea', '#764ba2']}
                                style={styles.gradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            >
                                <Text style={styles.buttonText}>Sign In</Text>
                                <Icon name="arrow-forward" size={20} color="#fff" style={styles.buttonIcon} />
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animatable.View>
                    {/* Sign Up Link */}
                    <Animatable.View
                        animation="fadeIn"
                        duration={1000}
                        delay={1800}
                        style={styles.signupContainer}
                    >
                        <Text style={styles.signupText}>Don't have an account? </Text>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('welcome')}
                        >
                            <Text style={styles.signupLink}>Sign Up</Text>
                        </TouchableOpacity>
                    </Animatable.View>
                </Animatable.View>
            </LinearGradient>
        </KeyboardAvoidingView>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    floatingCircle1: {
        position: 'absolute',
        top: height * 0.1,
        left: width * 0.1,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    floatingCircle2: {
        position: 'absolute',
        bottom: height * 0.15,
        right: width * 0.1,
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    welcomeText: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 10,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    subtitle: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 16,
        marginTop: 5,
    },
    formContainer: {
        backgroundColor: '#fff',
        width: '100%',
        borderRadius: 25,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 15,
        transform: [{ translateY: 0 }],
    },
    label: {
        color: '#333',
        fontWeight: '600',
        marginBottom: 8,
        fontSize: 14,
        marginLeft: 5,
    },
    inputContainer: {
        // alignItems: 'center',
        borderWidth: 2,
        borderColor: '#e1e1e1',
        borderRadius: 15,
        paddingHorizontal: 40,
        backgroundColor: '#f8f9fa',
        marginBottom: 20,
        height: 55,

    },
    inputContainerFocused: {
        borderColor: '#667eea',
        backgroundColor: '#fff',
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 10,

    },
    inputIcon: {
        position: 'absolute',
        top: 17,
        left: 12,
        zIndex: 1,
    },
    inputIcon1: {
        position: 'absolute',
        top: 17,
        left: 2,
        zIndex: 1,
    },
    // input: {
    //     flex: 1,
    //     color: '#333',
    //     fontSize: 16
    // },

    passwordContainer: {
        marginBottom: 10,
        position: 'relative',
    },
    eyeIcon: {
        position: 'absolute',
        top: 17,
        right: 12,
        // justifyContent: 'center',
        // alignItems: 'center',
        zIndex: 1,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 25,
    },
    forgotPasswordText: {
        color: '#667eea',
        fontWeight: '600',
    },
    buttonContainer: {
        marginBottom: 25,
    },
    button: {
        borderRadius: 15,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    gradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
        marginRight: 10,
    },
    buttonIcon: {
        marginLeft: 5,
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    signupText: {
        color: '#666',
        fontSize: 14,
    },
    signupLink: {
        color: '#667eea',
        fontWeight: 'bold',
        fontSize: 14,
    },
});



// const { success, data, message } = response.data;

// if (success && data?.accessToken) {
//     console.log("✅ Login Success:");
//     console.log("Access Token:", data.accessToken);
//     console.log("Refresh Token:", data.refreshToken);
//     console.log("User Data:", data.user);

//     try {
//         await AsyncStorage.multiSet([
//             ['accessToken', data.accessToken],
//             ['refreshToken', data.refreshToken],
//             ['userData', JSON.stringify(data.user)]
//         ]);
//         console.log("✅ Tokens and user data saved successfully.");
//         navigation.replace('home');
//     } catch (error) {
//         console.log("❌ Error saving tokens:", error);
//     }
// } else {
//     console.log("❌ Login Failed:", message || "Invalid credentials");
//     Alert.alert("Login Failed", message || "Invalid credentials");
// }