import { StyleSheet } from 'react-native'
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from 'react-native-responsive-dimensions';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'space-between',
    },
    // Close Button
    closeButton: {
        position: 'absolute',
        top: responsiveHeight(6),
        left: responsiveWidth(5),
        width: responsiveWidth(12),
        height: responsiveWidth(12),
        borderRadius: responsiveWidth(6),
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    closeButtonText: {
        color: 'white',
        fontSize: responsiveFontSize(2.5),
        fontWeight: 'bold',
    },
    // Top Controls
    topControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: responsiveWidth(5),
        paddingTop: responsiveHeight(6),
    },
    controlButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1),
        borderRadius: responsiveWidth(2),
    },
    controlButtonText: {
        color: 'white',
        fontSize: responsiveFontSize(1.8),
        fontWeight: '600',
    },
    // Bottom Controls
    bottomControls: {
        alignItems: 'center',
        paddingBottom: responsiveHeight(8),
    },
    captureButtonContainer: {
        alignItems: 'center',
    },
    captureButton: {
        width: responsiveWidth(20),
        height: responsiveWidth(20),
        borderRadius: responsiveWidth(10),
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: responsiveWidth(1),
        borderColor: 'white',
    },
    captureButtonInner: {
        width: responsiveWidth(16),
        height: responsiveWidth(16),
        borderRadius: responsiveWidth(8),
        backgroundColor: 'white',
    },
    // Preview Styles
    previewContainer: {
        flex: 1,
        backgroundColor: 'black',
    },
    previewImage: {
        flex: 1,
        width: '100%',
    },
    previewControls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: responsiveHeight(3),
        paddingHorizontal: responsiveWidth(5),
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    previewButton: {
        paddingHorizontal: responsiveWidth(8),
        paddingVertical: responsiveHeight(1.5),
        borderRadius: responsiveWidth(2),
        minWidth: responsiveWidth(30),
        alignItems: 'center',
    },
    retakeButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderWidth: 1,
        borderColor: 'white',
    },
    usePhotoButton: {
        backgroundColor: '#007AFF',
    },
    previewButtonText: {
        color: 'white',
        fontSize: responsiveFontSize(1.8),
        fontWeight: '600',
    },
    // Permission & Error Styles
    permissionContainer: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: responsiveWidth(10),
    },
    permissionText: {
        color: 'white',
        fontSize: responsiveFontSize(2.2),
        textAlign: 'center',
        marginBottom: responsiveHeight(3),
        lineHeight: responsiveHeight(3),
    },
    errorText: {
        color: 'white',
        fontSize: responsiveFontSize(2.5),
        textAlign: 'center',
        marginTop: responsiveHeight(6),
        marginHorizontal: responsiveWidth(10),
        lineHeight: responsiveHeight(3),
    },
    button: {
        backgroundColor: '#007AFF',
        paddingHorizontal: responsiveWidth(8),
        paddingVertical: responsiveHeight(1.8),
        borderRadius: responsiveWidth(6),
        minWidth: responsiveWidth(40),
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: responsiveFontSize(2),
        fontWeight: 'bold',
    },
})

export default styles