
import { View, FlatList, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, Alert } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ChatuiNavbar from '../chapUi/ChatuiNavbar'
import { useNavigation, useRoute } from '@react-navigation/native'
import MessageBubble from '../chapUi/MessageBubble'
import MessageInput from '../chapUi/MessageInput'
import styles from '../chapUi/chatuistyle/ChatWithpersonStyle'
import VideoCallScreen from '../chapUi/VideoCallScreen'
const ChatWithperson = () => {
    const route = useRoute();
    const navigation = useNavigation()
    const { data } = route.params
    const flatListRef = useRef(null)

    const [messages, setMessages] = useState([
        {
            id: '1',
            message: 'Hey there! How are you doing?',
            isOwnMessage: false,
            time: '10:00 AM',
            status: 'delivered'
        },
        {
            id: '2',
            message: 'I\'m good! Just working on some projects. How about you?',
            isOwnMessage: true,
            time: '10:01 AM',
            status: 'read'
        },
        {
            id: '3',
            message: 'Same here! Working on React Native apps.',
            isOwnMessage: false,
            time: '10:02 AM',
            status: 'delivered'
        }
    ])


    // video call strema section
    const [isVideoCallActive, setIsVideoCallActive] = useState(false)
    const [callType, setCallType] = useState('')
    const [callStatus, setCallStatus] = useState('')



    useEffect(() => {

        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true })
        }, 10)
    }, [messages])

    const handleSendMessage = (messageText) => {
        const newMessage = {
            id: Date.now().toString(),
            message: messageText,
            isOwnMessage: true,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'sent'
        }

        setMessages(prev => [...prev, newMessage])


        setTimeout(() => {
            const replyMessage = {
                id: (Date.now() + 1).toString(),
                message: 'Thanks for your message!',
                isOwnMessage: false,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: 'delivered'
            }
            setMessages(prev => [...prev, replyMessage])
        }, 1000 + Math.random() * 1000)
    }


    // handle the video call functionality

    const handleVideoCall = () => {
        Alert.alert(
            'Start Video Call',
            `Call ${data.name}?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Call',
                    onPress: () => {
                        setCallType('outgoing')
                        setCallStatus('calling')
                        setIsVideoCallActive(true)
                        setTimeout(() => {
                            setCallStatus('active')
                            const callMessage = {
                                id: Date.now().toString(),
                                message: 'Video call started',
                                isOwnMessage: false,
                                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                                status: 'delivered',
                                isSystemMessage: true
                            }
                            setMessages(prev => [...prev, callMessage])
                        }, 3000)
                    }
                }
            ]
        )
    }

    const handleVoiceCall = () => {
        Alert.alert(
            'Start Voice Call',
            `Call ${data.name}?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Call',
                    onPress: () => {
                        // Implement voice call logic here
                        Alert.alert('Voice Call', 'Voice call functionality would be implemented here')
                    }
                }
            ]
        )
    }

    const handleEndCall = () => {
        // Add call ended message to chat
        const callMessage = {
            id: Date.now().toString(),
            message: 'Video call ended',
            isOwnMessage: false,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'delivered',
            isSystemMessage: true
        }
        setMessages(prev => [...prev, callMessage])

        setIsVideoCallActive(false)
        setCallStatus('ended')
        setCallType('')
    }

    const handleCallAccept = () => {
        setCallStatus('active')
    }

    const handleCallReject = () => {
        setIsVideoCallActive(false)
        setCallStatus('ended')
        setCallType('')
    }

    const renderMessage = ({ item }) => (
        <MessageBubble
            message={item.message}
            isOwnMessage={item.isOwnMessage}
            time={item.time}
            status={item.status}
        />
    )


    const handleProfilePress = () => {
        const profileData = {
            profilePic: data.profilePic,
            userName: data.name,
            isOnline: true,
            showBackButton: true,
            showThreeDots: true,
        };

        navigation.navigate('chatuipersonaldata', { profileData });
    };

    return (
        <View style={styles.container}>

            {isVideoCallActive && (
                <VideoCallScreen
                    user={data}
                    callType={callType}
                    callStatus={callStatus}
                    onEndCall={handleEndCall}
                    onAcceptCall={handleCallAccept}
                    onRejectCall={handleCallReject}
                    isVisible={isVideoCallActive}
                />
            )}

            <SafeAreaView style={styles.safeAreaTop} edges={["top"]} />
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}

                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >

                <View style={styles.innerContainer}>
                    {/* Navbar */}
                    <ChatuiNavbar
                        title={data.name}
                        subtitle={isVideoCallActive ? "In a call" : "online"}
                        showBackButton={true}
                        isGroup={false}
                        showSearch={false}
                        showVideoCall={true}
                        showVoiceCall={true}
                        onBackPress={() => navigation.goBack()}
                        onVideoCallPress={handleVideoCall}
                        onVoiceCallPress={handleVoiceCall}
                        profilePic={data.profilePic}
                        isInCall={isVideoCallActive}
                        onProfilePress={handleProfilePress}

                    />

                    {/* Messages List */}
                    <View style={styles.messagesContainer}>
                        <FlatList
                            ref={flatListRef}
                            data={messages}
                            renderItem={renderMessage}
                            keyExtractor={item => item.id}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={styles.messagesList}
                            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                            keyboardDismissMode="interactive"
                            keyboardShouldPersistTaps="handled"
                            scrollToOverflowEnabled={true}
                            maintainVisibleContentPosition={{
                                minIndexForVisible: 0,
                                autoscrollToTopThreshold: 100
                            }}


                        />
                    </View>


                    <MessageInput onSendMessage={handleSendMessage}
                        disabled={isVideoCallActive}
                    />
                </View>

            </KeyboardAvoidingView>

            <SafeAreaView style={styles.safeAreaBottom} />
        </View>
    )
}

export default ChatWithperson


