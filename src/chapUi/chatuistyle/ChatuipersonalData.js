// import { StyleSheet } from 'react-native';
// import {
//     responsiveHeight,
//     responsiveWidth,
//     responsiveFontSize,
// } from 'react-native-responsive-dimensions';

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#0b141a',
//     },

//     // Sticky Header Styles
//     stickyHeader: {
//         position: 'absolute',
//         top: 30,
//         left: 0,
//         right: 0,
//         height: 60,
//         backgroundColor: '#202c33',
//         flexDirection: 'row',
//         alignItems: 'center',
//         paddingHorizontal: 10,
//         zIndex: 1000,
//         elevation: 4,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.25,
//         shadowRadius: 3.84,
//     },

//     headerButton: {
//         padding: 8,
//     },

//     headerCenter: {
//         flex: 1,
//         flexDirection: 'row',
//         alignItems: 'center',
//         marginLeft: 10,
//     },

//     headerProfilePic: {
//         width: 35,
//         height: 35,
//         borderRadius: 17.5,
//     },

//     headerUserName: {
//         color: '#e9edef',
//         fontSize: responsiveFontSize(2.2),
//         fontWeight: '500',
//         marginLeft: 12,
//         flex: 1,
//     },

//     // Top Section
//     topSection: {
//         backgroundColor: '#202c33',
//         paddingBottom: 20,
//     },

//     topBar: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         paddingHorizontal: 15,
//         paddingTop: 10,
//         paddingBottom: 20,
//     },

//     spacer: {
//         flex: 1,
//     },

//     profileSection: {
//         alignItems: 'center',
//         paddingBottom: 10,
//     },

//     profilePicImg: {
//         width: responsiveWidth(30),
//         height: responsiveWidth(30),
//         borderRadius: responsiveWidth(15),
//         marginBottom: 15,
//     },

//     userName: {
//         color: '#e9edef',
//         fontSize: responsiveFontSize(3),
//         fontWeight: '500',
//         marginBottom: 5,
//     },

//     phoneNumber: {
//         color: '#8696a0',
//         fontSize: responsiveFontSize(2),
//     },

//     // Action Buttons
//     actionContainer: {
//         flexDirection: 'row',
//         backgroundColor: '#202c33',
//         paddingVertical: 20,
//         paddingHorizontal: 15,
//         justifyContent: 'space-around',
//         marginBottom: 10,
//     },

//     actionButton: {
//         alignItems: 'center',
//         flex: 1,
//     },

//     actionIcon: {
//         width: 50,
//         height: 50,
//         borderRadius: 25,
//         backgroundColor: '#0b141a',
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginBottom: 8,
//     },

//     actionText: {
//         color: '#8696a0',
//         fontSize: responsiveFontSize(1.6),
//     },

//     // Sections
//     section: {
//         backgroundColor: '#0b141a',
//         marginBottom: 10,
//     },

//     listItem: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: '#111b21',
//         paddingHorizontal: 15,
//         paddingVertical: 15,
//         borderBottomWidth: 0.5,
//         borderBottomColor: '#1f2c34',
//     },

//     listContent: {
//         flex: 1,
//         marginLeft: 15,
//     },

//     listContentWithToggle: {
//         flex: 1,
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginLeft: 15,
//     },

//     listTitle: {
//         color: '#e9edef',
//         fontSize: responsiveFontSize(2),
//         marginBottom: 3,
//     },

//     listSubtitle: {
//         color: '#8696a0',
//         fontSize: responsiveFontSize(1.7),
//         lineHeight: 20,
//     },

//     toggle: {
//         width: 45,
//         height: 26,
//         borderRadius: 13,
//         backgroundColor: '#233138',
//     },

//     // Media Section
//     mediaSection: {
//         backgroundColor: '#111b21',
//         paddingHorizontal: 15,
//         paddingVertical: 12,
//         flexDirection: 'row',
//         alignItems: 'center',
//     },

//     sectionTitle: {
//         color: '#8696a0',
//         fontSize: responsiveFontSize(1.8),
//         flex: 1,
//     },

//     mediaRow: {
//         flexDirection: 'row',
//         gap: 5,
//     },

//     mediaPlaceholder: {
//         width: 80,
//         height: 80,
//         backgroundColor: '#233138',
//         borderRadius: 5,
//     },

//     chevron: {
//         marginLeft: 10,
//     },

//     // Group Section
//     groupIcon: {
//         width: 45,
//         height: 45,
//         borderRadius: 22.5,
//         backgroundColor: '#233138',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },

//     // Danger Zone
//     dangerText: {
//         color: '#ea3323',
//         fontSize: responsiveFontSize(2),
//         marginLeft: 15,
//     },

//     bottomPadding: {
//         height: 30,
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
        flex: 1,
        backgroundColor: '#0b141a',
    },

    // Sticky Header Styles
    stickyHeader: {
        position: 'absolute',
        top: responsiveHeight(5),
        left: 0,
        right: 0,
        height: 60,
        backgroundColor: '#202c33',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        zIndex: 1000,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },

    headerButton: {
        padding: 8,
    },

    headerCenter: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 10,
    },

    headerProfilePic: {
        width: 35,
        height: 35,
        borderRadius: 17.5,
    },

    headerUserName: {
        color: '#e9edef',
        fontSize: responsiveFontSize(2.2),
        fontWeight: '500',
        marginLeft: 12,
        flex: 1,
    },

    // Top Section
    topSection: {
        backgroundColor: '#202c33',
        paddingBottom: 20,
    },

    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 10,
        paddingBottom: 20,
    },

    spacer: {
        flex: 1,
    },

    profileSection: {
        alignItems: 'center',
        paddingBottom: 10,
    },

    profilePicImg: {
        width: responsiveWidth(30),
        height: responsiveWidth(30),
        borderRadius: responsiveWidth(15),
        marginBottom: 15,
    },

    userName: {
        color: '#e9edef',
        fontSize: responsiveFontSize(3),
        fontWeight: '500',
        marginBottom: 5,
    },

    phoneNumber: {
        color: '#8696a0',
        fontSize: responsiveFontSize(2),
    },

    // Action Buttons
    actionContainer: {
        flexDirection: 'row',
        backgroundColor: '#202c33',
        paddingVertical: 20,
        paddingHorizontal: 15,
        justifyContent: 'space-around',
        marginBottom: 10,
    },

    actionButton: {
        alignItems: 'center',
        flex: 1,
    },

    actionIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#0b141a',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },

    actionText: {
        color: '#8696a0',
        fontSize: responsiveFontSize(1.6),
    },

    // Sections
    section: {
        backgroundColor: '#0b141a',
        marginBottom: 10,
    },

    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#111b21',
        paddingHorizontal: 15,
        paddingVertical: 15,
        borderBottomWidth: 0.5,
        borderBottomColor: '#1f2c34',
    },

    listContent: {
        flex: 1,
        marginLeft: 15,
    },

    listContentWithToggle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginLeft: 15,
    },

    toggleTextContainer: {
        flex: 1,
        marginRight: 15,
    },

    listTitle: {
        color: '#e9edef',
        fontSize: responsiveFontSize(2),
        marginBottom: 3,
    },

    listSubtitle: {
        color: '#8696a0',
        fontSize: responsiveFontSize(1.7),
        lineHeight: 20,
    },

    listRight: {
        marginLeft: 10,
    },

    listRightText: {
        color: '#8696a0',
        fontSize: responsiveFontSize(1.8),
    },

    // Toggle Switch
    toggleContainer: {
        padding: 5,
    },

    toggleTrack: {
        width: 50,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#233138',
        justifyContent: 'center',
        paddingHorizontal: 3,
    },

    toggleTrackActive: {
        backgroundColor: '#00a884',
    },

    toggleThumb: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: '#8696a0',
        alignSelf: 'flex-start',
    },

    toggleThumbActive: {
        backgroundColor: '#fff',
        alignSelf: 'flex-end',
    },

    // Media Section
    mediaSection: {
        backgroundColor: '#111b21',
        paddingHorizontal: 15,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    mediaSectionLeft: {
        flex: 1,
    },

    sectionTitle: {
        color: '#8696a0',
        fontSize: responsiveFontSize(1.8),
        marginBottom: 10,
    },

    mediaRow: {
        flexDirection: 'row',
        gap: 5,
    },

    mediaPlaceholder: {
        width: 80,
        height: 80,
        backgroundColor: '#1f2c34',
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Group Section
    groupIcon: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#233138',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Danger Zone
    dangerText: {
        color: '#ea3323',
        fontSize: responsiveFontSize(2),
        marginLeft: 15,
    },

    bottomPadding: {
        height: 30,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.9)",
        justifyContent: "center",
        alignItems: "center",
    },
    fullImage: {
        width: responsiveWidth(90),
        height: responsiveHeight(70),
    },
    closeButton: {
        position: "absolute",
        top: responsiveHeight(2),
        right: 20,
        zIndex: 1,
        padding: 8,
    },
});

export default styles;