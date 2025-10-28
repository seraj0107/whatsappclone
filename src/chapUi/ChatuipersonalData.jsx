// import { View, Text, TouchableOpacity, Image, ScrollView, Animated, Switch } from 'react-native'
// import React, { useRef, useState } from 'react'
// import { useNavigation, useRoute } from '@react-navigation/native'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import styles from '../chapUi/chatuistyle/ChatuipersonalData'

// const ChatuipersonalData = () => {
//     const navigation = useNavigation()
//     const route = useRoute()
//     const { profileData } = route.params;
//     const scrollY = useRef(new Animated.Value(0)).current;
//     const [showStickyHeader, setShowStickyHeader] = useState(false);
//     const [isChatLocked, setIsChatLocked] = useState(false);
//     const handleScroll = Animated.event(
//         [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//         {
//             useNativeDriver: false,
//             listener: (event) => {
//                 const offsetY = event.nativeEvent.contentOffset.y;
//                 setShowStickyHeader(offsetY > 100);
//             },
//         }
//     );

//     return (
//         <SafeAreaView style={styles.container}>
//             {/* Sticky Header */}
//             {showStickyHeader && (
//                 <View style={styles.stickyHeader}>
//                     <TouchableOpacity
//                         onPress={() => navigation.goBack()}
//                         style={styles.headerButton}
//                     >
//                         <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
//                     </TouchableOpacity>

//                     <View style={styles.headerCenter}>
//                         <Image
//                             source={{ uri: profileData.profilePic }}
//                             style={styles.headerProfilePic}
//                         />
//                         <Text style={styles.headerUserName} numberOfLines={1}>
//                             {profileData.userName}
//                         </Text>
//                     </View>

//                     <TouchableOpacity style={styles.headerButton}>
//                         <MaterialCommunityIcons name="dots-vertical" size={24} color="#fff" />
//                     </TouchableOpacity>
//                 </View>
//             )}

//             <ScrollView
//                 onScroll={handleScroll}
//                 scrollEventThrottle={16}
//                 showsVerticalScrollIndicator={false}
//             >
//                 {/* Top Section with Profile */}
//                 <View style={styles.topSection}>
//                     <View style={styles.topBar}>
//                         {profileData.showBackButton && (
//                             <TouchableOpacity onPress={() => navigation.goBack()}>
//                                 <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
//                             </TouchableOpacity>
//                         )}
//                         <View style={styles.spacer} />
//                         {profileData.showBackButton && (
//                             <TouchableOpacity>
//                                 <MaterialCommunityIcons name="dots-vertical" size={24} color="#fff" />
//                             </TouchableOpacity>
//                         )}
//                     </View>

//                     <View style={styles.profileSection}>
//                         <Image
//                             source={{ uri: profileData.profilePic }}
//                             style={styles.profilePicImg}
//                         />
//                         <Text style={styles.userName}>{profileData.userName}</Text>
//                         <Text style={styles.phoneNumber}>{profileData.phoneNumber || '+91 12345 67890'}</Text>
//                     </View>
//                 </View>

//                 {/* Action Buttons */}
//                 <View style={styles.actionContainer}>
//                     <TouchableOpacity style={styles.actionButton}>
//                         <View style={styles.actionIcon}>
//                             <MaterialCommunityIcons name="phone" size={24} color="#00a884" />
//                         </View>
//                         <Text style={styles.actionText}>Audio</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.actionButton}>
//                         <View style={styles.actionIcon}>
//                             <MaterialCommunityIcons name="video" size={24} color="#00a884" />
//                         </View>
//                         <Text style={styles.actionText}>Video</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.actionButton}>
//                         <View style={styles.actionIcon}>
//                             <MaterialCommunityIcons name="currency-inr" size={24} color="#00a884" />
//                         </View>
//                         <Text style={styles.actionText}>Pay</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.actionButton}>
//                         <View style={styles.actionIcon}>
//                             <MaterialCommunityIcons name="magnify" size={24} color="#00a884" />
//                         </View>
//                         <Text style={styles.actionText}>Search</Text>
//                     </TouchableOpacity>
//                 </View>

//                 {/* Business Info */}
//                 <View style={styles.section}>
//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="information-outline" size={24} color="#8696a0" />
//                         <View style={styles.listContent}>
//                             <Text style={styles.listTitle}>Business account</Text>
//                             <Text style={styles.listSubtitle}>This account uses WhatsApp Business</Text>
//                         </View>
//                     </TouchableOpacity>
//                 </View>

//                 {/* Media, Links, and Docs */}
//                 <View style={styles.section}>
//                     <TouchableOpacity style={styles.mediaSection}>
//                         <Text style={styles.sectionTitle}>Media, links, and docs</Text>
//                         <View style={styles.mediaRow}>
//                             <View style={styles.mediaPlaceholder} />
//                             <View style={styles.mediaPlaceholder} />
//                             <View style={styles.mediaPlaceholder} />
//                         </View>
//                         <MaterialCommunityIcons name="chevron-right" size={24} color="#8696a0" style={styles.chevron} />
//                     </TouchableOpacity>
//                 </View>

//                 {/* Settings Section */}
//                 <View style={styles.section}>
//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="bell-outline" size={24} color="#8696a0" />
//                         <View style={styles.listContent}>
//                             <Text style={styles.listTitle}>Notifications</Text>
//                             <Text style={styles.listSubtitle}>On</Text>
//                         </View>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="image-outline" size={24} color="#8696a0" />
//                         <View style={styles.listContent}>
//                             <Text style={styles.listTitle}>Media visibility</Text>
//                             <Text style={styles.listSubtitle}>Default</Text>
//                         </View>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="lock-outline" size={24} color="#8696a0" />
//                         <View style={styles.listContent}>
//                             <Text style={styles.listTitle}>Encryption</Text>
//                             <Text style={styles.listSubtitle}>Messages and calls are end-to-end encrypted. Tap to learn more.</Text>
//                         </View>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="timer-sand" size={24} color="#8696a0" />
//                         <View style={styles.listContent}>
//                             <Text style={styles.listTitle}>Disappearing messages</Text>
//                             <Text style={styles.listSubtitle}>Off</Text>
//                         </View>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="lock" size={24} color="#8696a0" />
//                         {/* <View style={styles.listContentWithToggle}>
//                             <View>
//                                 <Text style={styles.listTitle}>Chat lock</Text>
//                                 <Text style={styles.listSubtitle}>Lock and hide this chat on this device</Text>
//                             </View>
//                             <View style={styles.toggle} />
//                         </View> */}
//                         <View style={styles.listItem}>

//                             <View style={styles.listContentWithToggle}>
//                                 <View>
//                                     <Text style={styles.listTitle}>Chat lock</Text>
//                                     <Text style={styles.listSubtitle}>Lock and hide this chat on this device</Text>
//                                 </View>
//                                 <Switch
//                                     value={isChatLocked}
//                                     onValueChange={setIsChatLocked}
//                                     trackColor={{ false: '#233138', true: '#00a884' }}
//                                     thumbColor={isChatLocked ? '#fff' : '#f4f3f4'}
//                                     ios_backgroundColor="#3e3e3e"
//                                 />
//                             </View>
//                         </View>

//                     </TouchableOpacity>
//                 </View>

//                 {/* Groups Section */}
//                 <View style={styles.section}>
//                     <TouchableOpacity style={styles.listItem}>
//                         <View style={styles.groupIcon}>
//                             <MaterialCommunityIcons name="account-multiple" size={20} color="#8696a0" />
//                         </View>
//                         <View style={styles.listContent}>
//                             <Text style={styles.listTitle}>Create group with {profileData.userName}</Text>
//                         </View>
//                     </TouchableOpacity>
//                 </View>

//                 {/* Danger Zone */}
//                 <View style={styles.section}>
//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="block-helper" size={24} color="#ea3323" />
//                         <Text style={styles.dangerText}>Block {profileData.userName}</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity style={styles.listItem}>
//                         <MaterialCommunityIcons name="thumb-down-outline" size={24} color="#ea3323" />
//                         <Text style={styles.dangerText}>Report {profileData.userName}</Text>
//                     </TouchableOpacity>
//                 </View>

//                 <View style={styles.bottomPadding} />
//             </ScrollView>
//         </SafeAreaView>
//     )
// }

// export default ChatuipersonalData


import { View, Text, TouchableOpacity, Image, ScrollView, Animated, Modal } from 'react-native'
import React, { useRef, useState } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from '../chapUi/chatuistyle/ChatuipersonalData'

const ChatuipersonalData = () => {
    const navigation = useNavigation()
    const route = useRoute()
    const { profileData } = route.params;
    const scrollY = useRef(new Animated.Value(0)).current;
    const [showStickyHeader, setShowStickyHeader] = useState(false);
    const [chatLockEnabled, setChatLockEnabled] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        {
            useNativeDriver: false,
            listener: (event) => {
                const offsetY = event.nativeEvent.contentOffset.y;
                setShowStickyHeader(offsetY > 100);
            },
        }
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Sticky Header */}
            {showStickyHeader && (
                <View style={styles.stickyHeader}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.headerButton}
                    >
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
                    </TouchableOpacity>

                    <View style={styles.headerCenter}>
                        <Image
                            source={{ uri: profileData.profilePic }}
                            style={styles.headerProfilePic}
                        />
                        <Text style={styles.headerUserName} numberOfLines={1}>
                            {profileData.userName}
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.headerButton}>
                        <MaterialCommunityIcons name="dots-vertical" size={24} color="#fff" />
                    </TouchableOpacity>
                </View>
            )}

            <ScrollView
                onScroll={handleScroll}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {/* Top Section with Profile */}
                <View style={styles.topSection}>
                    <View style={styles.topBar}>
                        {profileData.showBackButton && (
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
                            </TouchableOpacity>
                        )}
                        <View style={styles.spacer} />
                        {profileData.showBackButton && (
                            <TouchableOpacity>
                                <MaterialCommunityIcons name="dots-vertical" size={24} color="#fff" />
                            </TouchableOpacity>
                        )}
                    </View>

                    <View style={styles.profileSection}>
                        <TouchableOpacity onPress={() => setModalVisible(true)}>
                            <Image
                                source={{ uri: profileData.profilePic }}
                                style={styles.profilePicImg}
                            />
                        </TouchableOpacity>
                        <Text style={styles.userName}>{profileData.userName}</Text>
                        <Text style={styles.phoneNumber}>{profileData.phoneNumber || '+91 12345 67890'}</Text>
                    </View>
                </View>


                {/* showing the image in full screen */}
                <Modal visible={modalVisible} transparent={true}>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setModalVisible(false)}
                    >
                        <MaterialCommunityIcons name="close" size={30} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.modalContainer}
                        onPress={() => setModalVisible(false)}
                    >
                        <Image
                            source={{ uri: profileData?.profilePic }}
                            style={styles.fullImage}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </Modal>
                {/* Action Buttons */}
                <View style={styles.actionContainer}>
                    <TouchableOpacity style={styles.actionButton}>
                        <View style={styles.actionIcon}>
                            <MaterialCommunityIcons name="phone" size={24} color="#00a884" />
                        </View>
                        <Text style={styles.actionText}>Audio</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={styles.actionIcon}>
                            <MaterialCommunityIcons name="video" size={24} color="#00a884" />
                        </View>
                        <Text style={styles.actionText}>Video</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={styles.actionIcon}>
                            <MaterialCommunityIcons name="currency-inr" size={24} color="#00a884" />
                        </View>
                        <Text style={styles.actionText}>Pay</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={styles.actionIcon}>
                            <MaterialCommunityIcons name="magnify" size={24} color="#00a884" />
                        </View>
                        <Text style={styles.actionText}>Search</Text>
                    </TouchableOpacity>
                </View>

                {/* Business Info */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="information-outline" size={24} color="#8696a0" />
                        <View style={styles.listContent}>
                            <Text style={styles.listTitle}>Business account</Text>
                            <Text style={styles.listSubtitle}>This account uses WhatsApp Business</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Media, Links, and Docs */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.mediaSection}>
                        <View style={styles.mediaSectionLeft}>
                            <Text style={styles.sectionTitle}>Media, links, and docs</Text>
                            <View style={styles.mediaRow}>
                                <View style={styles.mediaPlaceholder}>
                                    <MaterialCommunityIcons name="image-outline" size={30} color="#8696a0" />
                                </View>
                                <View style={styles.mediaPlaceholder}>
                                    <MaterialCommunityIcons name="play-circle-outline" size={30} color="#8696a0" />
                                </View>
                                <View style={styles.mediaPlaceholder}>
                                    <MaterialCommunityIcons name="file-document-outline" size={30} color="#8696a0" />
                                </View>
                            </View>
                        </View>
                        <MaterialCommunityIcons name="chevron-right" size={24} color="#8696a0" />
                    </TouchableOpacity>
                </View>

                {/* Settings Section */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="bell-outline" size={24} color="#8696a0" />
                        <View style={styles.listContent}>
                            <Text style={styles.listTitle}>Notifications</Text>
                        </View>
                        <View style={styles.listRight}>
                            <Text style={styles.listRightText}>On</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="image-outline" size={24} color="#8696a0" />
                        <View style={styles.listContent}>
                            <Text style={styles.listTitle}>Media visibility</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="lock-outline" size={24} color="#8696a0" />
                        <View style={styles.listContent}>
                            <Text style={styles.listTitle}>Encryption</Text>
                            <Text style={styles.listSubtitle}>Messages and calls are end-to-end encrypted. Tap to learn more.</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="timer-sand" size={24} color="#8696a0" />
                        <View style={styles.listContent}>
                            <Text style={styles.listTitle}>Disappearing messages</Text>
                        </View>
                        <View style={styles.listRight}>
                            <Text style={styles.listRightText}>Off</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={styles.listItem}>
                        <MaterialCommunityIcons name="lock" size={24} color="#8696a0" />
                        <View style={styles.listContentWithToggle}>
                            <View style={styles.toggleTextContainer}>
                                <Text style={styles.listTitle}>Chat lock</Text>
                                <Text style={styles.listSubtitle}>Lock and hide this chat on this device</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.toggleContainer}
                                onPress={() => setChatLockEnabled(!chatLockEnabled)}
                                activeOpacity={0.8}
                            >
                                <View style={[
                                    styles.toggleTrack,
                                    chatLockEnabled && styles.toggleTrackActive
                                ]}>
                                    <View style={[
                                        styles.toggleThumb,
                                        chatLockEnabled && styles.toggleThumbActive
                                    ]} />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Groups Section */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.listItem}>
                        <View style={styles.groupIcon}>
                            <MaterialCommunityIcons name="account-multiple" size={20} color="#8696a0" />
                        </View>
                        <View style={styles.listContent}>
                            <Text style={styles.listTitle}>Create group with {profileData.userName}</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Danger Zone */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="block-helper" size={24} color="#ea3323" />
                        <Text style={styles.dangerText}>Block {profileData.userName}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem}>
                        <MaterialCommunityIcons name="thumb-down-outline" size={24} color="#ea3323" />
                        <Text style={styles.dangerText}>Report {profileData.userName}</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.bottomPadding} />
            </ScrollView>
        </SafeAreaView>
    )
}

export default ChatuipersonalData