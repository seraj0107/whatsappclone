
import { View, Text, Alert, TouchableOpacity } from 'react-native'
import React, { useState, useRef } from 'react'
import { Camera, useCameraDevice, useCameraFormat, useCodeScanner, useCameraPermission } from 'react-native-vision-camera'
import styles from '../chapUi/chatuistyle/ChatuiBarCodeScannerStyle'

const ChatuiBarCodeScanner = ({ onClose }) => { // Added onClose prop
    const [scanned, setScanned] = useState(false)
    const [scannedData, setScannedData] = useState(null)
    const cameraRef = useRef(null)
    const { hasPermission, requestPermission } = useCameraPermission()

    // Get camera device and format
    const device = useCameraDevice('back')
    const format = useCameraFormat(device, [
        { videoResolution: { width: 1920, height: 1080 } },
        { fps: 30 }
    ])

    // Configure code scanner
    const codeScanner = useCodeScanner({
        codeTypes: ['qr', 'ean-13'],
        onCodeScanned: (codes) => {
            if (codes.length > 0 && !scanned) {
                const code = codes[0]
                if (code.value) {
                    setScanned(true)
                    setScannedData(code.value)

                    Alert.alert('QR Code Scanner', `Data: ${code.value}`, [
                        {
                            text: 'Scan Again',
                            onPress: () => {
                                setScanned(false)
                                setScannedData(null)
                            }
                        },
                        {
                            text: 'OK',
                            style: 'cancel',
                            onPress: () => {
                                // Optionally close scanner after successful scan
                                // onClose();
                            }
                        }
                    ])
                }
            }
        }
    })

    const reactivateScanner = () => {
        setScanned(false)
        setScannedData(null)
    }

    // Handle permission denial
    if (!hasPermission) {
        return (
            <View style={styles.permissionContainer}>
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
                <Text style={styles.permissionText}>
                    Camera permission is required to scan QR codes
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
            <Camera
                ref={cameraRef}
                style={styles.camera}
                device={device}
                format={format}
                codeScanner={codeScanner}
                isActive={!scanned}
                zoom={1}
            />

            <View style={styles.overlay}>
                {/* Close Button */}
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>

                {/* Top Content */}
                <View style={styles.topContent}>
                    <Text style={styles.title}>QR Code Scanner</Text>
                    <Text style={styles.subtitle}>
                        Align QR code within the frame to scan
                    </Text>
                </View>

                {/* Scanner Frame with Corner Markers */}
                <View style={styles.scannerFrame} />

                {/* Corner markers for better visual guidance */}
                <View style={[styles.corner, styles.cornerTopLeft]} />
                <View style={[styles.corner, styles.cornerTopRight]} />
                <View style={[styles.corner, styles.cornerBottomLeft]} />
                <View style={[styles.corner, styles.cornerBottomRight]} />

                {/* Bottom Content */}
                <View style={styles.bottomContent}>
                    {scannedData && (
                        <View style={styles.resultContainer}>
                            <Text style={styles.resultLabel}>Scanned Data:</Text>
                            <Text style={styles.resultText}>{scannedData}</Text>
                        </View>
                    )}

                    {scanned && (
                        <TouchableOpacity
                            style={styles.button}
                            onPress={reactivateScanner}
                        >
                            <Text style={styles.buttonText}>Scan Again</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    )
}

export default ChatuiBarCodeScanner
