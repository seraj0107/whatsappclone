import { View, Text, TouchableOpacity, Alert, Image } from 'react-native'
import React, { useState, useRef } from 'react'
import {
    Camera,
    useCameraDevice,
    useCameraFormat,
    useCameraPermission,
    TakePhotoOptions
} from 'react-native-vision-camera'
import styles from '../chapUi/chatuistyle/ChatuiClickPhotoStyle'

const ChatuiClickPhoto = ({ onPhotoTaken, onClose }) => {
    const [isCameraActive, setIsCameraActive] = useState(true)
    const [capturedPhoto, setCapturedPhoto] = useState(null)
    const [flash, setFlash] = useState('off')
    const cameraRef = useRef(null)
    const { hasPermission, requestPermission } = useCameraPermission()

    // Get camera device and format
    const device = useCameraDevice('back')
    const format = useCameraFormat(device, [
        { photoResolution: { width: 4032, height: 3024 } }, // 12MP
        { videoResolution: { width: 1920, height: 1080 } },
        { fps: 60 }
    ])

    // Take photo function
    const takePhoto = async () => {
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePhoto({
                    flash: flash,
                    qualityPrioritization: 'quality',
                    skipMetadata: false,
                    enableShutterSound: true,
                })

                setCapturedPhoto(`file://${photo.path}`)
                setIsCameraActive(false)

                // If parent component wants to handle the photo
                if (onPhotoTaken) {
                    onPhotoTaken(`file://${photo.path}`)
                }

            } catch (error) {
                console.error('Failed to take photo:', error)
                Alert.alert('Error', 'Failed to take photo. Please try again.')
            }
        }
    }

    // Retake photo
    const retakePhoto = () => {
        setCapturedPhoto(null)
        setIsCameraActive(true)
    }

    // Use photo
    const usePhoto = () => {
        if (onPhotoTaken && capturedPhoto) {
            onPhotoTaken(capturedPhoto)
        }
        if (onClose) {
            onClose()
        }
    }

    // Toggle flash
    const toggleFlash = () => {
        setFlash(current => {
            switch (current) {
                case 'off': return 'on'
                case 'on': return 'auto'
                case 'auto': return 'off'
                default: return 'off'
            }
        })
    }

    // Switch camera
    const switchCamera = () => {
        // This would require managing front/back camera state
        // For simplicity, we're keeping it to back camera only
        Alert.alert('Info', 'Camera switching feature can be implemented')
    }

    // Handle permission denial
    if (!hasPermission) {
        return (
            <View style={styles.permissionContainer}>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
                <Text style={styles.permissionText}>
                    Camera permission is required to take photos
                </Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={requestPermission}
                >
                    <Text style={styles.buttonText}>Grant Camera Permission</Text>
                </TouchableOpacity>
            </View>
        )
    }

    if (device == null) {
        return (
            <View style={styles.container}>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
                <Text style={styles.errorText}>Camera device not found</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {isCameraActive && !capturedPhoto ? (
                <>
                    <Camera
                        ref={cameraRef}
                        style={styles.camera}
                        device={device}
                        format={format}
                        isActive={isCameraActive}
                        photo={true}
                        zoom={1}
                    />

                    {/* Overlay */}
                    <View style={styles.overlay}>
                        {/* Close Button */}
                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>

                        {/* Top Controls */}
                        <View style={styles.topControls}>
                            <TouchableOpacity style={styles.controlButton} onPress={toggleFlash}>
                                <Text style={styles.controlButtonText}>
                                    {flash === 'off' ? '⚡️ Off' : flash === 'on' ? '⚡️ On' : '⚡️ Auto'}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.controlButton} onPress={switchCamera}>
                                <Text style={styles.controlButtonText}>🔄</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Bottom Controls */}
                        <View style={styles.bottomControls}>
                            <View style={styles.captureButtonContainer}>
                                <TouchableOpacity
                                    style={styles.captureButton}
                                    onPress={takePhoto}
                                >
                                    <View style={styles.captureButtonInner} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </>
            ) : capturedPhoto ? (
                // Photo Preview
                <View style={styles.previewContainer}>
                    <Image
                        source={{ uri: capturedPhoto }}
                        style={styles.previewImage}
                        resizeMode="contain"
                    />

                    <View style={styles.previewControls}>
                        <TouchableOpacity
                            style={[styles.previewButton, styles.retakeButton]}
                            onPress={retakePhoto}
                        >
                            <Text style={styles.previewButtonText}>Retake</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.previewButton, styles.usePhotoButton]}
                            onPress={usePhoto}
                        >
                            <Text style={styles.previewButtonText}>Use Photo</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : null}
        </View>
    )
}

export default ChatuiClickPhoto