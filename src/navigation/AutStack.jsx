// import { View, Text } from 'react-native'
// import React from 'react'
// import { createNativeStackNavigator } from '@react-navigation/native-stack'
// import Welcomscreen from '../components/Welcomscreen'
// import Login from '../screen/loginpage/Login'
// import Home from '../components/Home'
// const Stack = createNativeStackNavigator()
// const AutStack = () => {
//     return (
//         <Stack.Navigator
//             screenOptions={{
//                 headerShown: false
//             }}
//         >
//             <Stack.Screen name='login' component={Login} />

//             {/* <Stack.Screen name='welcome' component={Welcomscreen} /> */}
//         </Stack.Navigator>
//     )
// }

// export default AutStack


import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screen/loginpage/Login';
import Home from '../components/Home';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name='home' component={Home}/>
    </Stack.Navigator>
  );
};

export default AuthStack;
