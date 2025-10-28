import { StyleSheet, Platform } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#075E54',
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    safeAreaTop: {
        backgroundColor: '#075E54',
    },
    safeAreaBottom: {
        backgroundColor: '#F0F0F0',
    },
    innerContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        // top:5
    },
    messagesContainer: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    messagesList: {
        paddingVertical: 10,
        // paddingBottom: 8,
    },
    // In your ChatWithpersonStyle.js
    messagesList: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        flexGrow: 1,
    },
    messagesContainer: {
        flex: 1,
    },
});

export default styles;