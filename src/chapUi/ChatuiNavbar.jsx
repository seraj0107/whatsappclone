

// import { View, Text, TouchableOpacity, Image } from 'react-native';
// import React from 'react';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import PropTypes from 'prop-types'; // Import PropTypes
// import styles from '../chapUi/chatuistyle/Chatuinavbarstyle';

// const ChatuiNavbar = ({
//     title = 'WhatsApp',
//     subtitle = null,
//     isGroup = false,
//     showBackButton = false,
//     onlineStatus = null,
//     participantsCount = null,
//     profilePic = null,
//     onProfilePress = () => {},
//     showSearch = true,
//     onVideoCallPress = () => { }, 
//     onVoiceCallPress = () => { }, 
//     isInCall = false, 
//     onBackPress = () => { },
//     onSearch = () => { },
//     onMenu = () => { },
//     onGroupInfo = () => { },
// }) => {
//     return (
//         <View style={styles.container}>
//             <View style={styles.leftContainer}>
//                 {showBackButton && (
//                     <TouchableOpacity
//                         style={styles.backButton}
//                         onPress={onBackPress}
//                         activeOpacity={0.6}
//                     >
//                         <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//                     </TouchableOpacity>
//                 )}

//                 {/* Profile Picture or Icon */}
//                 {showBackButton && (
//                     <TouchableOpacity
//                         style={styles.profileContainer}
//                         onPress={isGroup ? onGroupInfo : null}
//                         activeOpacity={isGroup ? 0.6 : 1}
//                     >
//                         {profilePic ? (
//                             <Image
//                                 source={typeof profilePic === 'string' ? { uri: profilePic } : profilePic}
//                                 style={styles.profilePic}
//                                 onError={(e) => console.log('Image loading error:', e.nativeEvent.error)}
//                             />
//                         ) : (
//                             <View style={styles.profileIcon}>
//                                 <MaterialCommunityIcons
//                                     name={isGroup ? "account-group" : "account"}
//                                     size={20}
//                                     color="#075E54"
//                                 />
//                             </View>
//                         )}
//                     </TouchableOpacity>
//                 )}

//                 <TouchableOpacity
//                     style={[
//                         styles.titleContainer,
//                         showBackButton && styles.titleContainerWithProfile
//                     ]}
//                     onPress={isGroup && showBackButton ? onGroupInfo : null}
//                     activeOpacity={isGroup && showBackButton ? 0.6 : 1}
//                 >
//                     <Text style={styles.title} numberOfLines={1}>{title}</Text>

//                     {subtitle && (
//                         <View style={styles.subtitleContainer}>
//                             {isGroup && participantsCount && (
//                                 <Text style={styles.participantsCount}>({participantsCount})</Text>
//                             )}
//                             <Text style={styles.subtitle} numberOfLines={1}>
//                                 {subtitle}
//                             </Text>
//                         </View>
//                     )}

//                     {!isGroup && onlineStatus && (
//                         <Text style={styles.onlineStatus}>{onlineStatus}</Text>
//                     )}
//                 </TouchableOpacity>
//             </View>

// {/* here adding the profile click */}


//             <View style={styles.iconContainer}>
//                 {showBackButton ? (
//                     <>
//                         {!isGroup && (
//                             <>
//                                 <TouchableOpacity
//                                     style={styles.iconButton}
//                                     onPress={onVideoCallPress} // Changed from onVideoCall to onVideoCallPress
//                                     activeOpacity={0.6}
//                                     disabled={isInCall} // Disable during call
//                                 >
//                                     <MaterialCommunityIcons
//                                         name="video-outline"
//                                         size={24}
//                                         color={isInCall ? "#666666" : "#FFFFFF"} // Change color when disabled
//                                     />
//                                 </TouchableOpacity>
//                                 <TouchableOpacity
//                                     style={styles.iconButton}
//                                     onPress={onVoiceCallPress} // Changed from onVoiceCall to onVoiceCallPress
//                                     activeOpacity={0.6}
//                                     disabled={isInCall} // Disable during call
//                                 >
//                                     <MaterialCommunityIcons
//                                         name="phone-outline"
//                                         size={24}
//                                         color={isInCall ? "#666666" : "#FFFFFF"} // Change color when disabled
//                                     />
//                                 </TouchableOpacity>
//                             </>
//                         )}

//                         {showSearch && (
//                             <TouchableOpacity
//                                 style={styles.iconButton}
//                                 onPress={onSearch}
//                                 activeOpacity={0.6}
//                                 disabled={isInCall} // Disable during call
//                             >
//                                 <MaterialCommunityIcons
//                                     name="magnify"
//                                     size={24}
//                                     color={isInCall ? "#666666" : "#FFFFFF"}
//                                 />
//                             </TouchableOpacity>
//                         )}

//                         <TouchableOpacity
//                             style={styles.iconButton}
//                             onPress={onMenu}
//                             activeOpacity={0.6}
//                             disabled={isInCall} // Disable during call
//                         >
//                             <MaterialCommunityIcons
//                                 name="dots-vertical"
//                                 size={24}
//                                 color={isInCall ? "#666666" : "#FFFFFF"}
//                             />
//                         </TouchableOpacity>
//                     </>
//                 ) : (
//                     <>
//                         <TouchableOpacity style={styles.iconButton} activeOpacity={0.6}>
//                             <MaterialCommunityIcons name="qrcode-scan" size={24} color="#FFFFFF" />
//                         </TouchableOpacity>

//                         <TouchableOpacity style={styles.iconButton} activeOpacity={0.6}>
//                             <MaterialCommunityIcons name="camera-outline" size={24} color="#FFFFFF" />
//                         </TouchableOpacity>
//                         <TouchableOpacity style={styles.iconButton} activeOpacity={0.6}>
//                             <MaterialCommunityIcons name="dots-vertical" size={24} color="#FFFFFF" />
//                         </TouchableOpacity>
//                     </>
//                 )}
//             </View>
//         </View>
//     );
// };

// // Add PropTypes validation (optional but recommended)
// ChatuiNavbar.propTypes = {
//     title: PropTypes.string,
//     subtitle: PropTypes.string,
//     isGroup: PropTypes.bool,
//     showBackButton: PropTypes.bool,
//     onlineStatus: PropTypes.string,
//     participantsCount: PropTypes.number,
//     profilePic: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
//     showSearch: PropTypes.bool,
//     onVideoCallPress: PropTypes.func,
//     onVoiceCallPress: PropTypes.func,
//     isInCall: PropTypes.bool,
//     onBackPress: PropTypes.func,
//     onSearch: PropTypes.func,
//     onMenu: PropTypes.func,
//     onGroupInfo: PropTypes.func,
// };

// export default ChatuiNavbar;

import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import PropTypes from 'prop-types';
import styles from '../chapUi/chatuistyle/Chatuinavbarstyle';

const ChatuiNavbar = ({
    title = 'WhatsApp',
    subtitle = null,
    isGroup = false,
    showBackButton = false,
    onlineStatus = null,
    participantsCount = null,
    profilePic = null,
    onProfilePress = () => { },
    showSearch = true,
    onVideoCallPress = () => { },
    onVoiceCallPress = () => { },
    isInCall = false,
    onBackPress = () => { },
    onSearch = () => { },
    onMenu = () => { },
    onGroupInfo = () => { },
    onQRCodeScanPress = () => { },
    onCameraPress = () => { }
}) => {

    // Handle profile press based on whether it's a group or individual chat
    const handleProfilePress = () => {
        if (isGroup) {
            onGroupInfo();
        } else {
            onProfilePress();
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.leftContainer}>
                {showBackButton && (
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={onBackPress}
                        activeOpacity={0.6}
                    >
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                )}

                {/* Profile Picture or Icon */}
                {showBackButton && (
                    <TouchableOpacity
                        style={styles.profileContainer}
                        onPress={handleProfilePress}
                        activeOpacity={0.6}
                    >
                        {profilePic ? (
                            <Image
                                source={typeof profilePic === 'string' ? { uri: profilePic } : profilePic}
                                style={styles.profilePic}
                                onError={(e) => console.log('Image loading error:', e.nativeEvent.error)}
                            />
                        ) : (
                            <View style={styles.profileIcon}>
                                <MaterialCommunityIcons
                                    name={isGroup ? "account-group" : "account"}
                                    size={20}
                                    color="#075E54"
                                />
                            </View>
                        )}
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={[
                        styles.titleContainer,
                        showBackButton && styles.titleContainerWithProfile
                    ]}
                    onPress={handleProfilePress}
                    activeOpacity={0.6}
                >
                    <Text style={styles.title} numberOfLines={1}>{title}</Text>

                    {subtitle && (
                        <View style={styles.subtitleContainer}>
                            {isGroup && participantsCount && (
                                <Text style={styles.participantsCount}>({participantsCount})</Text>
                            )}
                            <Text style={styles.subtitle} numberOfLines={1}>
                                {subtitle}
                            </Text>
                        </View>
                    )}

                    {!isGroup && onlineStatus && (
                        <Text style={styles.onlineStatus}>{onlineStatus}</Text>
                    )}
                </TouchableOpacity>
            </View>

            <View style={styles.iconContainer}>
                {showBackButton ? (
                    <>
                        {!isGroup && (
                            <>
                                <TouchableOpacity
                                    style={styles.iconButton}
                                    onPress={onVideoCallPress}
                                    activeOpacity={0.6}
                                    disabled={isInCall}
                                >
                                    <MaterialCommunityIcons
                                        name="video-outline"
                                        size={24}
                                        color={isInCall ? "#666666" : "#FFFFFF"}
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.iconButton}
                                    onPress={onVoiceCallPress}
                                    activeOpacity={0.6}
                                    disabled={isInCall}
                                >
                                    <MaterialCommunityIcons
                                        name="phone-outline"
                                        size={24}
                                        color={isInCall ? "#666666" : "#FFFFFF"}
                                    />
                                </TouchableOpacity>
                            </>
                        )}

                        {showSearch && (
                            <TouchableOpacity
                                style={styles.iconButton}
                                onPress={onSearch}
                                activeOpacity={0.6}
                                disabled={isInCall}
                            >
                                <MaterialCommunityIcons
                                    name="magnify"
                                    size={24}
                                    color={isInCall ? "#666666" : "#FFFFFF"}
                                />
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={onMenu}
                            activeOpacity={0.6}
                            disabled={isInCall}
                        >
                            <MaterialCommunityIcons
                                name="dots-vertical"
                                size={24}
                                color={isInCall ? "#666666" : "#FFFFFF"}
                            />
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <TouchableOpacity style={styles.iconButton} activeOpacity={0.6}
                            onPress={onQRCodeScanPress}
                        >
                            <MaterialCommunityIcons name="qrcode-scan" size={24} color="#FFFFFF" />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.iconButton} activeOpacity={0.6}
                            onPress={onCameraPress}
                        >
                            <MaterialCommunityIcons name="camera-outline" size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton} activeOpacity={0.6}>
                            <MaterialCommunityIcons name="dots-vertical" size={24} color="#FFFFFF" />
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </View>
    );
};

// Updated PropTypes
ChatuiNavbar.propTypes = {
    title: PropTypes.string,
    subtitle: PropTypes.string,
    isGroup: PropTypes.bool,
    showBackButton: PropTypes.bool,
    onlineStatus: PropTypes.string,
    participantsCount: PropTypes.number,
    profilePic: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    onProfilePress: PropTypes.func, // Make sure this is included
    showSearch: PropTypes.bool,
    onVideoCallPress: PropTypes.func,
    onVoiceCallPress: PropTypes.func,
    isInCall: PropTypes.bool,
    onBackPress: PropTypes.func,
    onSearch: PropTypes.func,
    onMenu: PropTypes.func,
    onGroupInfo: PropTypes.func,
};

export default ChatuiNavbar;