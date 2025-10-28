import { StyleSheet, Platform, StatusBar } from 'react-native';
import {
    responsiveHeight,
    responsiveWidth,
    responsiveFontSize,
} from 'react-native-responsive-dimensions';


const styles = StyleSheet.create({

    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f2f5',
        marginHorizontal: responsiveWidth(4),
        marginVertical: responsiveHeight(1),
        paddingHorizontal: responsiveWidth(3),
        borderRadius: 8,
        height: responsiveHeight(5),
    },
    searchIcon: {
        marginRight: responsiveWidth(2),
    },
    searchInput: {
        flex: 1,
        fontSize: responsiveFontSize(2),
        color: '#000',
    },
    filterContainer: {
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1),
        borderBottomWidth: 1,
        borderBottomColor: '#e9edef',
    },
    filterButton: {
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1),
        marginRight: responsiveWidth(2),
        borderRadius: 20,
        backgroundColor: '#f0f2f5',
    },
    filterButtonActive: {
        backgroundColor: '#d9fdd3',
    },
    filterText: {
        fontSize: responsiveFontSize(1.8),
        color: '#667781',
    },
    filterTextActive: {
        color: '#008069',
        fontWeight: '600',
    },
    addButton: {
        width: responsiveWidth(10),
        height: responsiveWidth(10),
        borderRadius: responsiveWidth(5),
        backgroundColor: '#f0f2f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    archivedContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1.5),
        borderBottomWidth: 1,
        borderBottomColor: '#e9edef',
    },
    archivedText: {
        marginLeft: responsiveWidth(4),
        fontSize: responsiveFontSize(2),
        color: '#000',
        fontWeight: '500',
    },
    chatList: {
        flex: 1,
    },
    chatItem: {
        flexDirection: 'row',
        paddingHorizontal: responsiveWidth(4),
        paddingVertical: responsiveHeight(1.5),
        backgroundColor: '#fff',
    },
    profilePicContainer: {
        marginRight: responsiveWidth(3),
    },
    profilePic: {
        width: responsiveWidth(13),
        height: responsiveWidth(13),
        borderRadius: responsiveWidth(6.5),
        backgroundColor: '#484949ff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    chatContent: {
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: '#e9edef',
    },
    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: responsiveHeight(0.5),
    },
    chatName: {
        fontSize: responsiveFontSize(2),
        fontWeight: '600',
        color: '#000',
    },
    chatTime: {
        fontSize: responsiveFontSize(1.5),
        color: '#667781',
    },
    chatFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    lastMessage: {
        flex: 1,
        fontSize: responsiveFontSize(1.7),
        color: '#667781',
    },
    unreadBadge: {
        backgroundColor: '#25d366ff',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
    },
    unreadText: {
        color: '#fff',
        fontSize: responsiveFontSize(1.4),
        fontWeight: '600',
    },
    initialsText: {
        fontSize: responsiveFontSize(2.5),
        fontWeight: '600',
        color: '#fff',
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: responsiveWidth(6.5),
    },
})

export default styles;