

// import { StyleSheet } from 'react-native';
// import {
//     responsiveHeight,
//     responsiveWidth,
//     responsiveFontSize,
// } from 'react-native-responsive-dimensions';

// const styles = StyleSheet.create({
//     container: {
//         height: responsiveHeight(8),
//         backgroundColor: '#075E54',
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         paddingHorizontal: responsiveWidth(4),
//         paddingVertical: responsiveHeight(1),
//         elevation: 4,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.2,
//         shadowRadius: 3,
//     },
//     leftContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         flex: 1,
//     },
//     backButton: {
//         marginRight: responsiveWidth(3),
//         padding: responsiveWidth(1),
//     },
//     titleContainer: {
//         flex: 1,
//         justifyContent: 'center',
//     },
//     title: {
//         fontSize: responsiveFontSize(2.2),
//         fontWeight: '600',
//         color: '#FFFFFF',
//         letterSpacing: 0.5,
//     },
//     subtitleContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginTop: 2,
//     },
//     subtitle: {
//         color: '#E8F5E8',
//         fontSize: responsiveFontSize(1.6),
//         opacity: 0.9,
//     },
//     participantsCount: {
//         color: '#E8F5E8',
//         fontSize: responsiveFontSize(1.6),
//         opacity: 0.9,
//         marginRight: 4,
//     },
//     onlineStatus: {
//         color: '#E8F5E8',
//         fontSize: responsiveFontSize(1.4),
//         opacity: 0.8,
//         marginTop: 2,
//     },
//     iconContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: responsiveWidth(3),
//     },
//     iconButton: {
//         padding: responsiveWidth(1.5),
//         borderRadius: 50,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
// });

// export default styles;

import { StyleSheet } from 'react-native';
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from 'react-native-responsive-dimensions';

const styles = StyleSheet.create({
    container: {
        height: responsiveHeight(8),
        backgroundColor: '#075E54',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1),
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    leftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    backButton: {
        marginRight: responsiveWidth(2),
        padding: responsiveWidth(1),
    },
    profileContainer: {
        marginRight: responsiveWidth(3),
    },
    profilePic: {
        width: responsiveWidth(8),
        height: responsiveWidth(8),
        borderRadius: responsiveWidth(4),
    },
    profileIcon: {
        width: responsiveWidth(8),
        height: responsiveWidth(8),
        borderRadius: responsiveWidth(4),
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    titleContainerWithProfile: {
        marginLeft: 0,
    },
    title: {
        fontSize: responsiveFontSize(2.2),
        fontWeight: '600',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
    subtitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    subtitle: {
        color: '#E8F5E8',
        fontSize: responsiveFontSize(1.6),
        opacity: 0.9,
    },
    participantsCount: {
        color: '#E8F5E8',
        fontSize: responsiveFontSize(1.6),
        opacity: 0.9,
        marginRight: 4,
    },
    onlineStatus: {
        color: '#E8F5E8',
        fontSize: responsiveFontSize(1.4),
        opacity: 0.8,
        marginTop: 2,
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: responsiveWidth(3),
    },
    iconButton: {
        padding: responsiveWidth(1.5),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default styles;