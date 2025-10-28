
// import React, { useState, useRef } from 'react'
// import {
//     View,
//     Text,
//     Modal,
//     TouchableOpacity,
//     Image,
//     Animated,
//     StyleSheet,
//     Dimensions,
//     TouchableWithoutFeedback,
// } from 'react-native'
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
// import Ionicons from 'react-native-vector-icons/Ionicons'
// import {
//     responsiveHeight,
//     responsiveWidth,
//     responsiveFontSize,
// } from 'react-native-responsive-dimensions'

// const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')

// const ProfileImagePreviewModal = ({
//     visible,
//     imageUri,
//     userName,
//     onClose,
//     onVoiceCall,
//     onVideoCall,
//     onMessage
// }) => {
//     const [isFullScreen, setIsFullScreen] = useState(false)
//     const scaleAnim = useRef(new Animated.Value(0)).current
//     const opacityAnim = useRef(new Animated.Value(0)).current
//     const backgroundOpacity = useRef(new Animated.Value(0.5)).current

//     React.useEffect(() => {
//         if (visible) {
//             setIsFullScreen(false)
//             Animated.parallel([
//                 Animated.spring(scaleAnim, {
//                     toValue: 1,
//                     friction: 8,
//                     tension: 40,
//                     useNativeDriver: true,
//                 }),
//                 Animated.timing(opacityAnim, {
//                     toValue: 1,
//                     duration: 200,
//                     useNativeDriver: true,
//                 }),
//                 Animated.timing(backgroundOpacity, {
//                     toValue: 0.5,
//                     duration: 200,
//                     useNativeDriver: true,
//                 }),
//             ]).start()
//         } else {
//             scaleAnim.setValue(0)
//             opacityAnim.setValue(0)
//             backgroundOpacity.setValue(0.5)
//         }
//     }, [visible])

//     const handleImagePress = () => {
//         const newFullScreenState = !isFullScreen
//         setIsFullScreen(newFullScreenState)

//         Animated.parallel([
//             Animated.spring(scaleAnim, {
//                 toValue: newFullScreenState ? 1.2 : 1,
//                 friction: 8,
//                 tension: 40,
//                 useNativeDriver: true,
//             }),
//             Animated.timing(backgroundOpacity, {
//                 toValue: newFullScreenState ? 0.95 : 0.5,
//                 duration: 300,
//                 useNativeDriver: true,
//             }),
//         ]).start()
//     }

//     const handleClose = () => {
//         Animated.parallel([
//             Animated.timing(scaleAnim, {
//                 toValue: 0,
//                 duration: 200,
//                 useNativeDriver: true,
//             }),
//             Animated.timing(opacityAnim, {
//                 toValue: 0,
//                 duration: 200,
//                 useNativeDriver: true,
//             }),
//         ]).start(() => {
//             setIsFullScreen(false)
//             onClose()
//         })
//     }

//     const handleActionPress = (action) => {
//         handleClose()
//         setTimeout(() => {
//             if (action === 'voice' && onVoiceCall) {
//                 onVoiceCall()
//             } else if (action === 'video' && onVideoCall) {
//                 onVideoCall()
//             } else if (action === 'message' && onMessage) {
//                 onMessage()
//             }
//         }, 300)
//     }

//     if (!visible) return null

//     const imageSize = isFullScreen
//         ? { width: SCREEN_WIDTH, height: SCREEN_HEIGHT }
//         : { width: responsiveWidth(70), height: responsiveWidth(70) }

//     return (
//         <Modal
//             visible={visible}
//             transparent
//             animationType="none"
//             onRequestClose={handleClose}
//         >
//             <TouchableWithoutFeedback onPress={handleClose}>
//                 <Animated.View
//                     style={[
//                         styles.modalOverlay,
//                         {
//                             backgroundColor: backgroundOpacity.interpolate({
//                                 inputRange: [0.5, 0.95],
//                                 outputRange: ['rgba(0, 0, 0, 0.5)', 'rgba(0, 0, 0, 0.95)']
//                             })
//                         }
//                     ]}
//                 >
//                     <TouchableWithoutFeedback>
//                         <Animated.View
//                             style={[
//                                 styles.modalContent,
//                                 {
//                                     opacity: opacityAnim,
//                                 },
//                             ]}
//                         >
//                             {/* Header */}
//                             {!isFullScreen && (
//                                 <Animated.View
//                                     style={[
//                                         styles.header,
//                                         {
//                                             opacity: opacityAnim,
//                                         },
//                                     ]}
//                                 >
//                                     <Text style={styles.userName}>{userName}</Text>
//                                     <TouchableOpacity
//                                         onPress={handleClose}
//                                         style={styles.closeButton}
//                                     >
//                                         <MaterialCommunityIcons
//                                             name="close"
//                                             size={responsiveFontSize(3.5)}
//                                             color="#fff"
//                                         />
//                                     </TouchableOpacity>
//                                 </Animated.View>
//                             )}

//                             {/* Image Container */}
//                             <TouchableWithoutFeedback onPress={handleImagePress}>
//                                 <Animated.View
//                                     style={[
//                                         styles.imageContainer,
//                                         {
//                                             transform: [{ scale: scaleAnim }],
//                                         },
//                                         isFullScreen && styles.fullScreenImageContainer,
//                                     ]}
//                                 >
//                                     <Image
//                                         source={{ uri: imageUri }}
//                                         style={[
//                                             styles.profileImage,
//                                             imageSize,
//                                             !isFullScreen && styles.mediumImage,
//                                         ]}
//                                         resizeMode={isFullScreen ? 'contain' : 'cover'}
//                                     />
//                                 </Animated.View>
//                             </TouchableWithoutFeedback>

//                             {/* Action Buttons - Only show in small view */}
//                             {!isFullScreen && (
//                                 <Animated.View
//                                     style={[
//                                         styles.actionButtonsContainer,
//                                         {
//                                             opacity: opacityAnim,
//                                         },
//                                     ]}
//                                 >
//                                     {/* Message Button */}
//                                     <TouchableOpacity
//                                         style={styles.actionButton}
//                                         onPress={() => handleActionPress('message')}
//                                     >
//                                         <View style={styles.actionIconContainer}>
//                                             <MaterialCommunityIcons
//                                                 name="message-text"
//                                                 size={responsiveFontSize(3)}
//                                                 color="#25D366"
//                                             />
//                                         </View>
//                                         <Text style={styles.actionLabel}>Message</Text>
//                                     </TouchableOpacity>

//                                     {/* Voice Call Button */}
//                                     <TouchableOpacity
//                                         style={styles.actionButton}
//                                         onPress={() => handleActionPress('voice')}
//                                     >
//                                         <View style={styles.actionIconContainer}>
//                                             <Ionicons
//                                                 name="call"
//                                                 size={responsiveFontSize(3)}
//                                                 color="#25D366"
//                                             />
//                                         </View>
//                                         <Text style={styles.actionLabel}>Call</Text>
//                                     </TouchableOpacity>

//                                     {/* Video Call Button */}
//                                     <TouchableOpacity
//                                         style={styles.actionButton}
//                                         onPress={() => handleActionPress('video')}
//                                     >
//                                         <View style={styles.actionIconContainer}>
//                                             <Ionicons
//                                                 name="videocam"
//                                                 size={responsiveFontSize(3)}
//                                                 color="#25D366"
//                                             />
//                                         </View>
//                                         <Text style={styles.actionLabel}>Video</Text>
//                                     </TouchableOpacity>
//                                 </Animated.View>
//                             )}

//                             {/* Bottom Info */}
//                             {!isFullScreen && (
//                                 <Animated.View
//                                     style={[
//                                         styles.bottomInfo,
//                                         {
//                                             opacity: opacityAnim,
//                                         },
//                                     ]}
//                                 >
//                                     <Text style={styles.tapToEnlarge}>
//                                         Tap image to view full screen
//                                     </Text>
//                                 </Animated.View>
//                             )}

//                             {/* Full Screen Close Button */}
//                             {isFullScreen && (
//                                 <TouchableOpacity
//                                     onPress={handleClose}
//                                     style={styles.fullScreenCloseButton}
//                                 >
//                                     <MaterialCommunityIcons
//                                         name="close-circle"
//                                         size={responsiveFontSize(5)}
//                                         color="#fff"
//                                     />
//                                 </TouchableOpacity>
//                             )}
//                         </Animated.View>
//                     </TouchableWithoutFeedback>
//                 </Animated.View>
//             </TouchableWithoutFeedback>
//         </Modal>
//     )
// }

// const styles = StyleSheet.create({
//     modalOverlay: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     modalContent: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         width: '100%',
//     },
//     header: {
//         position: 'absolute',
//         top: responsiveHeight(6),
//         left: 0,
//         right: 0,
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         paddingHorizontal: responsiveWidth(5),
//         zIndex: 10,
//     },
//     userName: {
//         fontSize: responsiveFontSize(2.5),
//         color: '#fff',
//         fontWeight: 'bold',
//     },
//     closeButton: {
//         padding: responsiveWidth(2),
//     },
//     imageContainer: {
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     fullScreenImageContainer: {
//         width: '100%',
//         height: '100%',
//     },
//     profileImage: {
//         backgroundColor: '#1a1a1a',
//     },
//     mediumImage: {
//         borderRadius: responsiveWidth(5),
//         borderWidth: 2,
//         borderColor: '#fff',
//     },
//     actionButtonsContainer: {
//         position: 'absolute',
//         bottom: responsiveHeight(15),
//         flexDirection: 'row',
//         justifyContent: 'space-around',
//         alignItems: 'center',
//         width: responsiveWidth(80),
//         backgroundColor: 'rgba(30, 30, 30, 0.8)',
//         paddingVertical: responsiveHeight(2),
//         paddingHorizontal: responsiveWidth(4),
//         borderRadius: responsiveWidth(5),
//     },
//     actionButton: {
//         alignItems: 'center',
//         justifyContent: 'center',
//         flex: 1,
//     },
//     actionIconContainer: {
//         width: responsiveWidth(14),
//         height: responsiveWidth(14),
//         borderRadius: responsiveWidth(7),
//         backgroundColor: 'rgba(37, 211, 102, 0.15)',
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginBottom: responsiveHeight(0.8),
//     },
//     actionLabel: {
//         fontSize: responsiveFontSize(1.6),
//         color: '#fff',
//         fontWeight: '500',
//         marginTop: responsiveHeight(0.5),
//     },
//     bottomInfo: {
//         position: 'absolute',
//         bottom: responsiveHeight(8),
//         alignItems: 'center',
//     },
//     tapToEnlarge: {
//         fontSize: responsiveFontSize(1.6),
//         color: '#ccc',
//         textAlign: 'center',
//     },
//     fullScreenCloseButton: {
//         position: 'absolute',
//         top: responsiveHeight(6),
//         right: responsiveWidth(5),
//         zIndex: 10,
//     },
//     smallModalBox: {
//         width: responsiveWidth(85),
//         height: responsiveHeight(50),
//         backgroundColor: '#111',
//         borderRadius: responsiveWidth(4),
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: responsiveWidth(3)
//     },
//     fullScreenModalBox: {
//         width: '100%',
//         height: '100%',
//     }

// })

// export default ProfileImagePreviewModal




import React, { useState, useRef } from 'react'
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    Image,
    Animated,
    StyleSheet,
    Dimensions,
    TouchableWithoutFeedback,
} from 'react-native'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import Ionicons from 'react-native-vector-icons/Ionicons'
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from 'react-native-responsive-dimensions'

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window')

const ProfileImagePreviewModal = ({
    visible,
    imageUri,
    userName,
    onClose,
    onVoiceCall,
    onVideoCall,
    onMessage
}) => {
    const [isFullScreen, setIsFullScreen] = useState(false)
    const scaleAnim = useRef(new Animated.Value(0)).current
    const opacityAnim = useRef(new Animated.Value(0)).current
    const backgroundOpacity = useRef(new Animated.Value(0.6)).current

    React.useEffect(() => {
        if (visible) {
            setIsFullScreen(false)
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 9,
                    tension: 50,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(backgroundOpacity, {
                    toValue: 0.6,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start()
        } else {
            scaleAnim.setValue(0)
            opacityAnim.setValue(0)
            backgroundOpacity.setValue(0.6)
        }
    }, [visible])

    const handleImagePress = () => {
        const newFullScreenState = !isFullScreen
        setIsFullScreen(newFullScreenState)

        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: newFullScreenState ? 1.1 : 1,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.timing(backgroundOpacity, {
                toValue: newFullScreenState ? 0.98 : 0.6,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start()
    }

    const handleClose = () => {
        Animated.parallel([
            Animated.timing(scaleAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start(() => {
            setIsFullScreen(false)
            onClose()

        })
    }

    const handleActionPress = (action) => {
        handleClose()
        setTimeout(() => {
            if (action === 'voice' && onVoiceCall) {
                onVoiceCall()
            } else if (action === 'video' && onVideoCall) {
                onVideoCall()
            } else if (action === 'message' && onMessage) {
                onMessage()
            }
        }, 300)
    }

    if (!visible) return null

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={handleClose}
        >
            <TouchableWithoutFeedback onPress={handleClose}>
                <Animated.View
                    style={[
                        styles.modalOverlay,
                        {
                            backgroundColor: backgroundOpacity.interpolate({
                                inputRange: [0.6, 0.98],
                                outputRange: ['rgba(0, 0, 0, 0.6)', 'rgba(0, 0, 0, 0.98)']
                            })
                        }
                    ]}
                >
                    <TouchableWithoutFeedback>
                        <Animated.View
                            style={[
                                styles.modalContent,
                                {
                                    opacity: opacityAnim,
                                    transform: [{ scale: scaleAnim }],
                                },
                            ]}
                        >
                            {/* Small View - WhatsApp Card Style */}
                            {!isFullScreen && (
                                <View style={styles.smallModalBox}>
                                    {/* Close Button */}
                                    <TouchableOpacity
                                        onPress={handleClose}
                                        style={styles.closeButton}
                                    >
                                        <MaterialCommunityIcons
                                            name="close"
                                            size={responsiveFontSize(3)}
                                            color="#666"
                                        />
                                    </TouchableOpacity>

                                    {/* User Name */}
                                    <Text style={styles.userName}>{userName}</Text>

                                    {/* Image Container */}
                                    <TouchableOpacity
                                        activeOpacity={0.9}
                                        onPress={handleImagePress}
                                        style={styles.imageWrapper}
                                    >
                                        <Image
                                            source={{ uri: imageUri }}
                                            style={styles.profileImage}
                                            resizeMode="cover"
                                        />
                                    </TouchableOpacity>

                                    {/* Action Buttons */}
                                    <View style={styles.actionButtonsContainer}>
                                        {/* Message Button */}
                                        <TouchableOpacity
                                            style={styles.actionButton}
                                            onPress={() => handleActionPress('message')}
                                        >
                                            <View style={styles.actionIconContainer}>
                                                <MaterialCommunityIcons
                                                    name="message-text"
                                                    size={responsiveFontSize(2.8)}
                                                    color="#fff"
                                                />
                                            </View>
                                            <Text style={styles.actionLabel}>Message</Text>
                                        </TouchableOpacity>

                                        {/* Voice Call Button */}
                                        <TouchableOpacity
                                            style={styles.actionButton}
                                            onPress={() => handleActionPress('voice')}
                                        >
                                            <View style={styles.actionIconContainer}>
                                                <Ionicons
                                                    name="call"
                                                    size={responsiveFontSize(2.8)}
                                                    color="#fff"
                                                />
                                            </View>
                                            <Text style={styles.actionLabel}>Call</Text>
                                        </TouchableOpacity>

                                        {/* Video Call Button */}
                                        <TouchableOpacity
                                            style={styles.actionButton}
                                            onPress={() => handleActionPress('video')}
                                        >
                                            <View style={styles.actionIconContainer}>
                                                <Ionicons
                                                    name="videocam"
                                                    size={responsiveFontSize(2.8)}
                                                    color="#fff"
                                                />
                                            </View>
                                            <Text style={styles.actionLabel}>Video</Text>
                                        </TouchableOpacity>
                                    </View>

                                    {/* Bottom Text */}
                                    <Text style={styles.tapToEnlarge}>
                                        Tap photo to view full screen
                                    </Text>
                                </View>
                            )}

                            {/* Full Screen View */}
                            {isFullScreen && (
                                <View style={styles.fullScreenModalBox}>
                                    <TouchableOpacity
                                        activeOpacity={1}
                                        onPress={handleImagePress}
                                        style={styles.fullScreenImageWrapper}
                                    >
                                        <Image
                                            source={{ uri: imageUri }}
                                            style={styles.fullScreenImage}
                                            resizeMode="contain"
                                        />
                                    </TouchableOpacity>

                                    {/* Full Screen Close Button */}
                                    <TouchableOpacity
                                        onPress={handleClose}
                                        style={styles.fullScreenCloseButton}
                                    >
                                        <MaterialCommunityIcons
                                            name="close-circle"
                                            size={responsiveFontSize(5)}
                                            color="#fff"
                                        />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </Animated.View>
                    </TouchableWithoutFeedback>
                </Animated.View>
            </TouchableWithoutFeedback>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Small Modal (WhatsApp Card Style)
    smallModalBox: {
        width: responsiveWidth(85),
        backgroundColor: '#fff',
        borderRadius: responsiveWidth(4),
        padding: responsiveWidth(4),
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    closeButton: {
        position: 'absolute',
        top: responsiveHeight(1),
        right: responsiveWidth(1),
        zIndex: 10,
        padding: responsiveWidth(1),
    },
    userName: {
        fontSize: responsiveFontSize(2),
        fontWeight: '600',
        marginTop: responsiveHeight(2),
        color: '#000',
    },
    imageWrapper: {
        marginTop: responsiveHeight(2),
    },
    profileImage: {
        width: responsiveWidth(70),
        height: responsiveWidth(70),
        borderRadius: responsiveWidth(3),
        backgroundColor: '#f0f0f0',
    },
    actionButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
        marginTop: responsiveHeight(3),
        marginBottom: responsiveHeight(2),
    },
    actionButton: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    actionIconContainer: {
        width: responsiveWidth(13),
        height: responsiveWidth(13),
        borderRadius: responsiveWidth(6.5),
        backgroundColor: '#25D366',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: responsiveHeight(1),
    },
    actionLabel: {
        fontSize: responsiveFontSize(1.7),
        color: '#000',
        fontWeight: '500',
    },
    tapToEnlarge: {
        fontSize: responsiveFontSize(1.5),
        color: '#666',
        textAlign: 'center',
        marginBottom: responsiveHeight(1),
    },
    // Full Screen Modal
    fullScreenModalBox: {
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullScreenImageWrapper: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullScreenImage: {
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT,
        backgroundColor: '#000',
    },
    fullScreenCloseButton: {
        position: 'absolute',
        top: responsiveHeight(10),
        right: responsiveWidth(5),
        zIndex: 10,
        padding: responsiveWidth(2),
    },
})

export default ProfileImagePreviewModal

