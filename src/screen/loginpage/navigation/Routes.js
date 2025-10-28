import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../components/Home';
import Login from '../screen/loginpage/Login'; 
import ButtomTabNavigation from './ButtomTabNavigation';


const Stack = createNativeStackNavigator();

const Routes = () => {
    return (
        <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="BottomTabNavigation" component={ButtomTabNavigation} />
        </Stack.Navigator>
    );
};

export default Routes;
