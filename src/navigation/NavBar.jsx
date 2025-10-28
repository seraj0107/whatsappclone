
// import React from 'react';
// import { View, Text, TouchableOpacity, StatusBar, Platform } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { useNavigation } from '@react-navigation/native';
// import {
//   responsiveHeight,
//   responsiveWidth,
//   responsiveFontSize,
// } from 'react-native-responsive-dimensions';

// const NavBar = ({ title = 'Title' }) => {
//   const navigation = useNavigation();


//   const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : 0;

//   return (
//     <View style={{ backgroundColor: '#fff', paddingTop: STATUSBAR_HEIGHT }}>
//       <StatusBar
//         barStyle="dark-content"
//         backgroundColor="#fff"
//         translucent={false}
//       />
//       <View
//         style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           shadowColor: '#000',
//           shadowOpacity: 0.1,
//           shadowOffset: { width: 0, height: 2 },
//           shadowRadius: 3,
//           padding: responsiveHeight(1),

//         }}
//       >
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//           style={{ width: responsiveWidth(10), alignItems: 'flex-start' }}
//         >
//           <Icon
//             name="arrow-back-outline"
//             size={responsiveFontSize(2.8)}
//             color="#333"
//           />
//         </TouchableOpacity>

//         <View style={{ flex: 1, alignItems: 'center' }}>
//           <Text
//             style={{
//               fontSize: responsiveFontSize(2.5),
//               fontWeight: '600',
//               color: '#333',
//             }}
//             numberOfLines={1}
//             ellipsizeMode="tail"
//           >
//             {title}
//           </Text>
//         </View>

//         <View style={{ width: responsiveWidth(10) }} />
//       </View>
//     </View>
//   );
// };

// export default NavBar;


import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

const NavBar = ({
  title = 'Title',
  showBackButton = true,
  navigateTo = null,
  onBackPress = null
}) => {
  const navigation = useNavigation();

  const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : 0;

  const handleBackPress = () => {
    if (onBackPress) {
      // If custom function is provided
      onBackPress();
    } else if (navigateTo) {
      // If specific screen is provided
      navigation.navigate(navigateTo);
    } else {
      // Default: go back
      navigation.goBack();
    }
  };

  return (
    <View style={{ backgroundColor: '#fff', paddingTop: STATUSBAR_HEIGHT }}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#fff"
        translucent={false}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 3,
          padding: responsiveHeight(1),
        }}
      >
        {showBackButton ? (
          <TouchableOpacity
            onPress={handleBackPress}
            style={{ width: responsiveWidth(10), alignItems: 'flex-start' }}
          >
            <Icon
              name="arrow-back-outline"
              size={responsiveFontSize(2.8)}
              color="#333"
            />
          </TouchableOpacity>
        ) : (
          <View style={{ width: responsiveWidth(10) }} />
        )}

        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text
            style={{
              fontSize: responsiveFontSize(2.5),
              fontWeight: '600',
              color: '#333',
            }}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
        </View>

        <View style={{ width: responsiveWidth(10) }} />
      </View>
    </View>
  );
};

export default NavBar;
