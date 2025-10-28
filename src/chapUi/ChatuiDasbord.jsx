import { View, StatusBar } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatuiNavbar from './ChatuiNavbar'
import Chatui from './Chatui';
import ChatuiBarCodeScanner from '../chapUi/ChatuiBarCodeScanner'
import ChatuiClickPhoto from '../chapUi/ChatuiClickPhoto'

const ChatuiDashboard = () => {

    const [isScannerActive, setIsScannerActive] = useState(false)
    const [isCameraActive, setIsCameraActive] = useState(false)
    const [capturedPhoto, setCapturedPhoto] = useState(null)

    // const handleQRCodeScanner = () => {
    //     setIsScannerActive(true);
    // };
    // const handleScannerClose = () => {
    //     setIsScannerActive(false);
    // };

    const handleQRCodeScanner = () => {
        setIsScannerActive(true);
    };

    const handleScannerClose = () => {
        setIsScannerActive(false);
    };

    const handleCameraOpen = () => {
        setIsCameraActive(true);
    };

    const handleCameraClose = () => {
        setIsCameraActive(false);
    };

    const handlePhotoTaken = (photoUri) => {
        setCapturedPhoto(photoUri)
        setIsCameraActive(false)

        // You can handle the photo here - send it in chat, save it, etc.
        Alert.alert(
            'Photo Captured',
            'Photo has been captured successfully!',
            [
                {
                    text: 'OK',
                    onPress: () => {
                        // Optionally send the photo in chat
                        console.log('Photo URI:', photoUri)
                    }
                }
            ]
        )
    };
    return (
        <>
            {/* <SafeAreaView style={{ flex: 1, backgroundColor: '#cfcfc8ff' }}>
                <StatusBar barStyle="dark-content" backgroundColor="#fcf3f3ff" />

                {isScannerActive && (
                    <ChatuiBarCodeScanner onClose={handleScannerClose} />
                )}

                <View style={{ flex: 1, backgroundColor: '#FFF' }}>
                    <ChatuiNavbar
                        onQurcodePress={handleQurcodeScanner}
                    />
                    <Chatui />
                </View>


                {!isScannerActive && (
                    <View style={{ flex: 1, backgroundColor: '#FFF' }}>
                        <ChatuiNavbar
                            onQRCodeScanPress={handleQRCodeScanner} // correct prop name
                        />
                        <Chatui />
                    </View>
                )}

            </SafeAreaView> */}

            <SafeAreaView style={{ flex: 1, backgroundColor: '#cfcfc8ff' }}>
                <StatusBar barStyle="dark-content" backgroundColor="#fcf3f3ff" />

                {/* QR Code Scanner */}
                {isScannerActive && (
                    <ChatuiBarCodeScanner onClose={handleScannerClose} />
                )}

                {/* Photo Camera */}
                {isCameraActive && (
                    <ChatuiClickPhoto
                        onPhotoTaken={handlePhotoTaken}
                        onClose={handleCameraClose}
                    />
                )}

                {/* Main Chat Interface */}
                {!isScannerActive && !isCameraActive && (
                    <View style={{ flex: 1, backgroundColor: '#FFF' }}>
                        <ChatuiNavbar
                            onQRCodeScanPress={handleQRCodeScanner}
                            onCameraPress={handleCameraOpen} // Add this prop to your navbar
                        />
                        <Chatui capturedPhoto={capturedPhoto} />
                    </View>
                )}
            </SafeAreaView>
        </>
    )
}

export default ChatuiDashboard