import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import Home from '../components/Home';
import Profile from '../components/Profile';
import Offers from '../components/Offers';
import * as Animatable from 'react-native-animatable';
import Welcomscreen from '../components/Welcomscreen';
const Tab = createBottomTabNavigator();

// adding the animation normal

const AnimatedIcon = ({ name, focused, color, size }) => {
    const animation = focused ? 'bounceIn' : undefined;
    console.log({ name, focused, color, size })
    return (
        <Animatable.View animation={animation} duration={600}>
            <Icon name={name} color={color} size={size} />
        </Animatable.View>
    )
}

const ButtomTabNavigation = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#667eea',
                tabBarInactiveTintColor: '#999',
            }}
        >

            <Tab.Screen
                name="Home"
                component={Home}
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        // <Icon name="home-outline" color={color} size={size} />
                        <AnimatedIcon
                            name='home-outline'
                            focused={focused}
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Offers"
                component={Offers}
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        // <Icon name="pricetag-outline" color={color} size={size} />
                        <AnimatedIcon
                            name='pricetag-outline'
                            focused={focused}
                            color={color}
                            size={size}
                        />

                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={Profile}
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        // <Icon name="person-outline" color={color} size={size} /> 
                        <AnimatedIcon
                            name='person-outline'
                            focused={focused}
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

export default ButtomTabNavigation;
