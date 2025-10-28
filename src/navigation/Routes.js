import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screen/loginpage/Login';
import ButtomTabNavigation from './ButtomTabNavigation';
import AuthLoading from '../navigation/AuthLoading';
import Chatui from '../chapUi/Chatui';
import ChatuiDasbord from '../chapUi/ChatuiDasbord'
import ChatWithperson from '../chapUi/ChatWithperson'
import ChatuipersonalData from '../chapUi/ChatuipersonalData';
const Stack = createNativeStackNavigator();

const Routes = () => {
    return (
        <Stack.Navigator
            initialRouteName="AuthLoading"
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="AuthLoading" component={AuthLoading} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="BottomTabNavigation" component={ButtomTabNavigation} />
            <Stack.Screen name='chatuidasbord' component={ChatuiDasbord} />
            <Stack.Screen name='chatui' component={Chatui} />
            <Stack.Screen name='chatwithpersion' component={ChatWithperson} />
            <Stack.Screen name='chatuipersonaldata' component={ChatuipersonalData} />

        </Stack.Navigator>
    );
};

export default Routes;