// // ChatuiBarCodeScannerStyle.js
// import { StyleSheet, Dimensions } from 'react-native'
// import {
//     responsiveHeight,
//     responsiveWidth,
//     responsiveFontSize,
// } from 'react-native-responsive-dimensions';

// const { width, height } = Dimensions.get('window')

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: 'black',
//     },
//     camera: {
//         flex: 1,
//     },
//     overlay: {
//         ...StyleSheet.absoluteFillObject,
//         justifyContent: 'space-between',
//         alignItems: 'center',
//     },
//     topContent: {
//         marginTop: responsiveHeight(8), // ~8% of screen height
//         alignItems: 'center',
//         backgroundColor: 'rgba(0,0,0,0.7)',
//         paddingVertical: responsiveHeight(2.5), // ~2.5% of screen height
//         paddingHorizontal: responsiveWidth(5), // ~5% of screen width
//         borderRadius: responsiveWidth(2.5),
//         marginHorizontal: responsiveWidth(5),
//     },
//     title: {
//         fontSize: responsiveFontSize(3), // ~3% of base font size
//         fontWeight: 'bold',
//         color: 'white',
//         marginBottom: responsiveHeight(1),
//         textAlign: 'center',
//     },
//     subtitle: {
//         fontSize: responsiveFontSize(2), // ~2% of base font size
//         color: 'white',
//         textAlign: 'center',
//         lineHeight: responsiveHeight(2.5),
//     },
//     scannerFrame: {
//         width: responsiveWidth(70), // ~70% of screen width
//         height: responsiveWidth(70), // Keep it square
//         borderWidth: responsiveWidth(0.5),
//         borderColor: 'white',
//         backgroundColor: 'transparent',
//         borderRadius: responsiveWidth(2),
//     },
//     bottomContent: {
//         marginBottom: responsiveHeight(8), // ~8% of screen height
//         alignItems: 'center',
//         marginHorizontal: responsiveWidth(5),
//     },
//     resultContainer: {
//         backgroundColor: 'rgba(0,0,0,0.7)',
//         paddingVertical: responsiveHeight(2),
//         paddingHorizontal: responsiveWidth(4),
//         borderRadius: responsiveWidth(3),
//         marginBottom: responsiveHeight(2.5),
//         width: responsiveWidth(90), // ~90% of screen width
//     },
//     resultLabel: {
//         fontSize: responsiveFontSize(2.2),
//         color: 'white',
//         fontWeight: 'bold',
//         textAlign: 'center',
//         marginBottom: responsiveHeight(0.5),
//     },
//     resultText: {
//         fontSize: responsiveFontSize(1.8),
//         color: 'white',
//         textAlign: 'center',
//         lineHeight: responsiveHeight(2.2),
//     },
//     button: {
//         backgroundColor: '#007AFF',
//         paddingHorizontal: responsiveWidth(8),
//         paddingVertical: responsiveHeight(1.8),
//         borderRadius: responsiveWidth(6),
//         minWidth: responsiveWidth(40),
//         alignItems: 'center',
//         justifyContent: 'center',
//         shadowColor: '#000',
//         shadowOffset: {
//             width: 0,
//             height: 2,
//         },
//         shadowOpacity: 0.25,
//         shadowRadius: 3.84,
//         elevation: 5,
//     },
//     buttonText: {
//         color: 'white',
//         fontSize: responsiveFontSize(2),
//         fontWeight: 'bold',
//         textAlign: 'center',
//     },
//     errorText: {
//         color: 'white',
//         fontSize: responsiveFontSize(2.5),
//         textAlign: 'center',
//         marginTop: responsiveHeight(6),
//         marginHorizontal: responsiveWidth(10),
//         lineHeight: responsiveHeight(3),
//     },
//     permissionContainer: {
//         flex: 1,
//         backgroundColor: 'black',
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingHorizontal: responsiveWidth(10),
//     },
//     permissionText: {
//         color: 'white',
//         fontSize: responsiveFontSize(2.2),
//         textAlign: 'center',
//         marginBottom: responsiveHeight(3),
//         lineHeight: responsiveHeight(3),
//     },
//     // Additional responsive styles for camera overlay
//     corner: {
//         position: 'absolute',
//         width: responsiveWidth(5),
//         height: responsiveWidth(5),
//         borderColor: 'white',
//     },
//     cornerTopLeft: {
//         top: responsiveHeight(25),
//         left: responsiveWidth(15),
//         borderTopWidth: responsiveWidth(1),
//         borderLeftWidth: responsiveWidth(1),
//     },
//     cornerTopRight: {
//         top: responsiveHeight(25),
//         right: responsiveWidth(15),
//         borderTopWidth: responsiveWidth(1),
//         borderRightWidth: responsiveWidth(1),
//     },
//     cornerBottomLeft: {
//         bottom: responsiveHeight(30),
//         left: responsiveWidth(15),
//         borderBottomWidth: responsiveWidth(1),
//         borderLeftWidth: responsiveWidth(1),
//     },
//     cornerBottomRight: {
//         bottom: responsiveHeight(30),
//         right: responsiveWidth(15),
//         borderBottomWidth: responsiveWidth(1),
//         borderRightWidth: responsiveWidth(1),
//     },
//     loseButton: {
//         position: 'absolute',
//         top: responsiveHeight(6), // Adjust as needed
//         left: responsiveWidth(5), // Adjust as needed
//         width: responsiveWidth(12),
//         height: responsiveWidth(12),
//         borderRadius: responsiveWidth(6),
//         backgroundColor: 'rgba(0, 0, 0, 0.6)',
//         justifyContent: 'center',
//         alignItems: 'center',
//         zIndex: 10,
//     },
//     closeButtonText: {
//         color: 'white',
//         fontSize: responsiveFontSize(2.5),
//         fontWeight: 'bold',
//     },
// })

// export default styles;



// ChatuiBarCodeScannerStyle.js
import { StyleSheet, Dimensions } from 'react-native'
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from 'react-native-responsive-dimensions';

const { width, height } = Dimensions.get('window')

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
        alignItems: 'center',
    },
    // Close Button Styles
    closeButton: {
        position: 'absolute',
        top: responsiveHeight(6),
        right: responsiveWidth(5),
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
    topContent: {
        marginTop: responsiveHeight(12), // Increased to account for close button
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingVertical: responsiveHeight(2.5),
        paddingHorizontal: responsiveWidth(5),
        borderRadius: responsiveWidth(2.5),
        marginHorizontal: responsiveWidth(5),
    },
    title: {
        fontSize: responsiveFontSize(3),
        fontWeight: 'bold',
        color: 'white',
        marginBottom: responsiveHeight(1),
        textAlign: 'center',
    },
    subtitle: {
        fontSize: responsiveFontSize(2),
        color: 'white',
        textAlign: 'center',
        lineHeight: responsiveHeight(2.5),
    },
    scannerFrame: {
        width: responsiveWidth(70),
        height: responsiveWidth(70),
        borderWidth: responsiveWidth(0.5),
        borderColor: 'white',
        backgroundColor: 'transparent',
        borderRadius: responsiveWidth(2),
    },
    bottomContent: {
        marginBottom: responsiveHeight(8),
        alignItems: 'center',
        marginHorizontal: responsiveWidth(5),
    },
    resultContainer: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingVertical: responsiveHeight(2),
        paddingHorizontal: responsiveWidth(4),
        borderRadius: responsiveWidth(3),
        marginBottom: responsiveHeight(2.5),
        width: responsiveWidth(90),
    },
    resultLabel: {
        fontSize: responsiveFontSize(2.2),
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: responsiveHeight(0.5),
    },
    resultText: {
        fontSize: responsiveFontSize(1.8),
        color: 'white',
        textAlign: 'center',
        lineHeight: responsiveHeight(2.2),
    },
    button: {
        backgroundColor: '#007AFF',
        paddingHorizontal: responsiveWidth(8),
        paddingVertical: responsiveHeight(1.8),
        borderRadius: responsiveWidth(6),
        minWidth: responsiveWidth(40),
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: responsiveFontSize(2),
        fontWeight: 'bold',
        textAlign: 'center',
    },
    errorText: {
        color: 'white',
        fontSize: responsiveFontSize(2.5),
        textAlign: 'center',
        marginTop: responsiveHeight(6),
        marginHorizontal: responsiveWidth(10),
        lineHeight: responsiveHeight(3),
    },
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
    // Corner markers
    corner: {
        position: 'absolute',
        width: responsiveWidth(5),
        height: responsiveWidth(5),
        borderColor: 'white',
    },
    cornerTopLeft: {
        top: responsiveHeight(25),
        left: responsiveWidth(15),
        borderTopWidth: responsiveWidth(1),
        borderLeftWidth: responsiveWidth(1),
    },
    cornerTopRight: {
        top: responsiveHeight(25),
        right: responsiveWidth(15),
        borderTopWidth: responsiveWidth(1),
        borderRightWidth: responsiveWidth(1),
    },
    cornerBottomLeft: {
        bottom: responsiveHeight(30),
        left: responsiveWidth(15),
        borderBottomWidth: responsiveWidth(1),
        borderLeftWidth: responsiveWidth(1),
    },
    cornerBottomRight: {
        bottom: responsiveHeight(30),
        right: responsiveWidth(15),
        borderBottomWidth: responsiveWidth(1),
        borderRightWidth: responsiveWidth(1),
    },
})

export default styles;
