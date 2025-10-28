// Installation: npm install react-native-push-notification react-native-push-notification-ios

// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, ScrollView, Alert, Button } from 'react-native';
// import PushNotification from 'react-native-push-notification';
// import { useNavigation } from '@react-navigation/native';

// const Notification = () => {
//   const [notificationData, setNotificationData] = useState(null);
//   const [permissionStatus, setPermissionStatus] = useState('Not checked');
//   const navigation = useNavigation();

//   useEffect(() => {
//     setupNotifications();
//     requestPermissions();
//   }, []);

//   // Configure push notifications
//   const setupNotifications = () => {
//     PushNotification.configure({
//       // What happens when app is running and notification is received
//       onNotification: function (notification) {
//         console.log('Notification received:', notification);

//         setNotificationData({
//           title: notification.title,
//           body: notification.message,
//           data: notification.data,
//           type: notification.foreground ? 'foreground' : 'background',
//         });

//         // Show local alert if in foreground
//         if (notification.foreground) {
//           Alert.alert(
//             notification.title || 'New Notification',
//             notification.message || 'You have a new message'
//           );
//         }

//         // Handle notification tap/press
//         if (notification.userInteraction) {
//           handleNotificationPress(notification);
//         }

//         // Mark notification as processed
//         notification.finish(PushNotification.ForegroundPresentationOption.Badge);
//       },

//       // Android specific
//       onRegistrationError: function (err) {
//         console.error(err.message, err);
//       },

//       // Permissions popup message
//       permissions: {
//         alert: true,
//         badge: true,
//         sound: true,
//       },

//       popInitialNotification: true,
//       requestPermissions: true,
//     });
//   };

//   // Request notification permissions
//   const requestPermissions = () => {
//     PushNotification.requestPermissions();
//     setPermissionStatus('Requested');
//   };

//   // Handle notification press - navigate to relevant screen
//   const handleNotificationPress = (notification) => {
//     const type = notification.data?.type || 'default';

//     console.log('Handling notification press:', type);

//     // Example: Navigate based on notification type
//     if (type === 'order') {
//       navigation.navigate('OrderDetails', { orderId: notification.data?.orderId });
//     } else if (type === 'message') {
//       navigation.navigate('Messages', { userId: notification.data?.userId });
//     } else {
//       navigation.navigate('Notifications');
//     }
//   };

//   // Test: Send local notification
//   const sendLocalNotification = () => {
//     PushNotification.localNotification({
//       channelId: 'default-channel',
//       title: 'Test Notification',
//       message: 'This is a test foreground notification',
//       smallIcon: 'ic_launcher',
//       largeIconUrl: 'https://my-cdn.com/my-image.png',
//       bigText: 'This is a longer description that shows in expanded view',
//       subText: 'Test notification',
//       vibrate: true,
//       vibration: 300,
//       soundName: 'default',
//       importance: 'high',
//       priority: 'high',
//       data: {
//         type: 'test',
//         message: 'Test data payload',
//       },
//     });
//   };

//   // Test: Send notification that will appear after 5 seconds
//   const sendScheduledNotification = () => {
//     PushNotification.localNotificationSchedule({
//       channelId: 'default-channel',
//       title: 'Scheduled Notification',
//       message: 'This notification was scheduled for 5 seconds from now',
//       date: new Date(Date.now() + 5 * 1000),
//       smallIcon: 'ic_launcher',
//       vibrate: true,
//     });
//   };

//   // Create notification channel (Android 8.0+)
//   const createNotificationChannel = () => {
//     PushNotification.createChannel({
//       channelId: 'default-channel',
//       channelName: 'Default Channel',
//       channelDescription: 'A default channel for notifications',
//       soundName: 'default',
//       importance: 4,
//       vibrate: true,
//     });
//   };

//   useEffect(() => {
//     createNotificationChannel();
//   }, []);

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>React Native Push Notifications</Text>

//       <View style={styles.section}>
//         <Text style={styles.label}>Permission Status:</Text>
//         <Text style={styles.value}>{permissionStatus}</Text>
//         <View style={styles.buttonContainer}>
//           <Button title="Request Permissions" onPress={requestPermissions} />
//         </View>
//       </View>

//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Test Notifications</Text>
//         <View style={styles.buttonContainer}>
//           <Button 
//             title="Send Local Notification" 
//             onPress={sendLocalNotification}
//             color="#007AFF"
//           />
//         </View>
//         <View style={styles.buttonContainer}>
//           <Button 
//             title="Send Scheduled Notification" 
//             onPress={sendScheduledNotification}
//             color="#34C759"
//           />
//         </View>
//       </View>

//       {notificationData && (
//         <View style={styles.notificationBox}>
//           <Text style={styles.notificationTitle}>Last Notification Received</Text>
//           <Text style={styles.notificationText}>
//             <Text style={styles.bold}>Title: </Text>
//             {notificationData.title}
//           </Text>
//           <Text style={styles.notificationText}>
//             <Text style={styles.bold}>Body: </Text>
//             {notificationData.body}
//           </Text>
//           <Text style={styles.notificationText}>
//             <Text style={styles.bold}>Type: </Text>
//             {notificationData.type}
//           </Text>
//           {notificationData.data && (
//             <Text style={styles.notificationText}>
//               <Text style={styles.bold}>Data: </Text>
//               {JSON.stringify(notificationData.data, null, 2)}
//             </Text>
//           )}
//         </View>
//       )}

//       <View style={styles.infoBox}>
//         <Text style={styles.infoTitle}>How It Works:</Text>
//         <Text style={styles.infoText}>
//           • <Text style={styles.bold}>Foreground:</Text> Notifications show when app is active
//         </Text>
//         <Text style={styles.infoText}>
//           • <Text style={styles.bold}>Background:</Text> Notifications show in notification tray
//         </Text>
//         <Text style={styles.infoText}>
//           • <Text style={styles.bold}>Killed:</Text> Notifications show even when app is closed
//         </Text>
//         <Text style={styles.infoText}>
//           • <Text style={styles.bold}>User Interaction:</Text> Tapping navigates to the right screen
//         </Text>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#333',
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 12,
//     color: '#333',
//   },
//   section: {
//     backgroundColor: 'white',
//     padding: 15,
//     marginBottom: 15,
//     borderRadius: 8,
//     borderLeftWidth: 4,
//     borderLeftColor: '#007AFF',
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#666',
//     marginBottom: 8,
//   },
//   value: {
//     fontSize: 14,
//     color: '#333',
//     marginBottom: 12,
//   },
//   buttonContainer: {
//     marginTop: 10,
//     overflow: 'hidden',
//     borderRadius: 6,
//   },
//   notificationBox: {
//     backgroundColor: '#E8F4F8',
//     padding: 15,
//     borderRadius: 8,
//     borderLeftWidth: 4,
//     borderLeftColor: '#17A2B8',
//     marginVertical: 15,
//   },
//   notificationTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#17A2B8',
//   },
//   notificationText: {
//     fontSize: 13,
//     color: '#333',
//     marginBottom: 8,
//     lineHeight: 20,
//   },
//   infoBox: {
//     backgroundColor: '#F0F9FF',
//     padding: 15,
//     borderRadius: 8,
//     borderLeftWidth: 4,
//     borderLeftColor: '#FF9500',
//     marginBottom: 20,
//   },
//   infoTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#FF9500',
//   },
//   infoText: {
//     fontSize: 13,
//     color: '#333',
//     marginBottom: 6,
//     lineHeight: 20,
//   },
//   bold: {
//     fontWeight: '600',
//   },
// });


// export default Notification



import { View, Text } from 'react-native'
import React from 'react'

const Notification = () => {
  return (
    <View>
      <Text>Notification</Text>
    </View>
  )
}

export default Notification
