import React, { useState, useEffect, useRef } from 'react'
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Animated,
    Alert,
} from 'react-native'
import {
    RTCPeerConnection,
    RTCView,
    mediaDevices,
} from 'react-native-webrtc'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from 'react-native-responsive-dimensions'

const VideoCallScreen = ({
    user,
    callType,
    callStatus,
    onEndCall,
    onAcceptCall,
    onRejectCall,
    isVisible
}) => {
    const [localStream, setLocalStream] = useState(null)
    const [remoteStream, setRemoteStream] = useState(null)
    const [isVideoEnabled, setIsVideoEnabled] = useState(true)
    const [isAudioEnabled, setIsAudioEnabled] = useState(true)
    const [isFrontCamera, setIsFrontCamera] = useState(true)

    const peerConnection = useRef(null)
    const fadeAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        if (isVisible) {
            startCall()
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start()
        } else {
            stopCall()
        }

        return () => {
            stopCall()
        }
    }, [isVisible])

    const startCall = async () => {
        try {
            const stream = await mediaDevices.getUserMedia({
                audio: true,
                video: {
                    mandatory: {
                        minWidth: 500,
                        minHeight: 300,
                        minFrameRate: 30,
                    },
                    facingMode: isFrontCamera ? 'user' : 'environment',
                }
            })

            setLocalStream(stream)
            initializePeerConnection()

        } catch (error) {
            console.error('Error starting call:', error)
            Alert.alert('Error', 'Could not start video call. Please check permissions.')
        }
    }

    const initializePeerConnection = () => {
        const configuration = {
            iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
        }

        peerConnection.current = new RTCPeerConnection(configuration)

        if (localStream) {
            localStream.getTracks().forEach(track => {
                peerConnection.current.addTrack(track, localStream)
            })
        }

        peerConnection.current.ontrack = (event) => {
            setRemoteStream(event.streams[0])
        }
    }

    const stopCall = () => {
        if (localStream) {
            localStream.getTracks().forEach(track => track.stop())
            setLocalStream(null)
        }
        if (peerConnection.current) {
            peerConnection.current.close()
            peerConnection.current = null
        }
        setRemoteStream(null)
    }

    const toggleVideo = () => {
        if (localStream) {
            const videoTrack = localStream.getVideoTracks()[0]
            if (videoTrack) {
                videoTrack.enabled = !videoTrack.enabled
                setIsVideoEnabled(!isVideoEnabled)
            }
        }
    }

    const toggleAudio = () => {
        if (localStream) {
            const audioTrack = localStream.getAudioTracks()[0]
            if (audioTrack) {
                audioTrack.enabled = !audioTrack.enabled
                setIsAudioEnabled(!isAudioEnabled)
            }
        }
    }

    const switchCamera = () => {
        if (localStream) {
            const videoTrack = localStream.getVideoTracks()[0]
            if (videoTrack && typeof videoTrack._switchCamera === 'function') {
                videoTrack._switchCamera()
                setIsFrontCamera(!isFrontCamera)
            }
        }
    }

    if (!isVisible) return null

    return (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
            <SafeAreaView style={styles.safeArea}>

                {/* Remote Video Stream */}
                {remoteStream ? (
                    <RTCView
                        streamURL={remoteStream.toURL()}
                        style={styles.remoteVideo}
                        objectFit="cover"
                    />
                ) : (
                    <View style={styles.remoteVideoPlaceholder}>
                        <Image
                            source={{ uri: user.profilePic }}
                            style={styles.userAvatar}
                        />
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.callStatus}>
                            {callStatus === 'calling' ? 'Calling...' :
                                callStatus === 'connecting' ? 'Connecting...' :
                                    'Connected'}
                        </Text>
                    </View>
                )}

                {/* Local Video Preview */}
                {localStream && isVideoEnabled && (
                    <RTCView
                        streamURL={localStream.toURL()}
                        style={styles.localVideo}
                        objectFit="cover"
                    />
                )}

                {/* Call Controls */}
                <View style={styles.controlsContainer}>

                    {/* Incoming Call UI */}
                    {callType === 'incoming' && callStatus === 'calling' && (
                        <View style={styles.incomingCallContainer}>
                            <Text style={styles.incomingCallText}>
                                Incoming Video Call
                            </Text>
                            <View style={styles.incomingCallButtons}>
                                <TouchableOpacity
                                    style={[styles.controlButton, styles.rejectButton]}
                                    onPress={onRejectCall}
                                >
                                    <Ionicons name="call" size={responsiveFontSize(3)} color="white" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.controlButton, styles.acceptButton]}
                                    onPress={onAcceptCall}
                                >
                                    <Ionicons name="videocam" size={responsiveFontSize(3)} color="white" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* Active Call Controls */}
                    {callStatus === 'active' && (
                        <View style={styles.activeCallControls}>
                            <TouchableOpacity
                                style={[styles.controlButton, !isAudioEnabled && styles.disabledButton]}
                                onPress={toggleAudio}
                            >
                                <Ionicons
                                    name={isAudioEnabled ? "mic" : "mic-off"}
                                    size={responsiveFontSize(3)}
                                    color="white"
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.controlButton, !isVideoEnabled && styles.disabledButton]}
                                onPress={toggleVideo}
                            >
                                <Ionicons
                                    name={isVideoEnabled ? "videocam" : "videocam-off"}
                                    size={responsiveFontSize(3)}
                                    color="white"
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.controlButton}
                                onPress={switchCamera}
                            >
                                <Ionicons name="camera-reverse" size={responsiveFontSize(3)} color="white" />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.controlButton, styles.endCallButton]}
                                onPress={onEndCall}
                            >
                                <Ionicons name="call" size={responsiveFontSize(3)} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* Outgoing Call UI */}
                    {callType === 'outgoing' && callStatus === 'calling' && (
                        <View style={styles.outgoingCallContainer}>
                            <Text style={styles.outgoingCallText}>Calling...</Text>
                            <TouchableOpacity
                                style={[styles.controlButton, styles.endCallButton]}
                                onPress={onEndCall}
                            >
                                <Ionicons name="call" size={responsiveFontSize(3)} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                {/* Call Info */}
                <View style={styles.callInfo}>
                    <Text style={styles.callTimer}>
                        {callStatus === 'active' ? '00:45' : ''}
                    </Text>
                </View>

            </SafeAreaView>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#000',
        zIndex: 1000,
    },
    safeArea: {
        flex: 1,
    },
    remoteVideo: {
        flex: 1,
        backgroundColor: '#000',
    },
    remoteVideoPlaceholder: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        justifyContent: 'center',
        alignItems: 'center',
    },
    localVideo: {
        position: 'absolute',
        top: responsiveHeight(6),
        right: responsiveWidth(5),
        width: responsiveWidth(25),
        height: responsiveHeight(20),
        borderRadius: responsiveWidth(2.5),
        borderWidth: 1,
        borderColor: '#fff',
    },
    userAvatar: {
        width: responsiveWidth(30),
        height: responsiveWidth(30),
        borderRadius: responsiveWidth(15),
        marginBottom: responsiveHeight(2.5),
    },
    userName: {
        fontSize: responsiveFontSize(3),
        color: 'white',
        fontWeight: 'bold',
        marginBottom: responsiveHeight(1.2),
    },
    callStatus: {
        fontSize: responsiveFontSize(2),
        color: '#ccc',
    },
    controlsContainer: {
        position: 'absolute',
        bottom: responsiveHeight(6),
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    activeCallControls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: responsiveWidth(80),
    },
    incomingCallContainer: {
        alignItems: 'center',
    },
    incomingCallButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: responsiveWidth(60),
        marginTop: responsiveHeight(3.5),
    },
    outgoingCallContainer: {
        alignItems: 'center',
    },
    controlButton: {
        width: responsiveWidth(15),
        height: responsiveWidth(15),
        borderRadius: responsiveWidth(7.5),
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: responsiveWidth(2.5),
    },
    acceptButton: {
        backgroundColor: '#4CAF50',
    },
    rejectButton: {
        backgroundColor: '#F44336',
    },
    endCallButton: {
        backgroundColor: '#F44336',
    },
    disabledButton: {
        backgroundColor: '#666',
    },
    incomingCallText: {
        fontSize: responsiveFontSize(2.5),
        color: 'white',
        fontWeight: 'bold',
    },
    outgoingCallText: {
        fontSize: responsiveFontSize(2.5),
        color: 'white',
        fontWeight: 'bold',
        marginBottom: responsiveHeight(2.5),
    },
    callInfo: {
        position: 'absolute',
        top: responsiveHeight(7.5),
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    callTimer: {
        fontSize: responsiveFontSize(2.2),
        color: 'white',
        fontWeight: 'bold',
    },
})

export default VideoCallScreen