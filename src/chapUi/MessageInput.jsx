// components/MessageInput.js
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { responsiveWidth, responsiveHeight, responsiveFontSize } from 'react-native-responsive-dimensions';

const MessageInput = ({ onSendMessage }) => {
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (message.trim()) {
            onSendMessage(message.trim());
            setMessage('');
        }
    };

    const handleSubmitEditing = () => {
        if (message.trim()) {
            handleSend();
        }
    };

    return (
        <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.attachmentButton} activeOpacity={0.6}>
                <MaterialCommunityIcons name="paperclip" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.emojiButton} activeOpacity={0.6}>
                <MaterialCommunityIcons name="emoticon-outline" size={24} color="#666" />
            </TouchableOpacity>

            <TextInput
                style={styles.textInput}
                value={message}
                onChangeText={setMessage}
                placeholder="Type a message"
                placeholderTextColor="#999"
                multiline
                maxLength={1000}
                onSubmitEditing={handleSubmitEditing}
                blurOnSubmit={false}
                returnKeyType="send"
                enablesReturnKeyAutomatically={true}
            />

            {message.trim() ? (
                <TouchableOpacity style={styles.sendButton} onPress={handleSend} activeOpacity={0.6}>
                    <MaterialCommunityIcons name="send" size={24} color="#075E54" />
                </TouchableOpacity>
            ) : (
                <TouchableOpacity style={styles.micButton} activeOpacity={0.6}>
                    <MaterialCommunityIcons name="microphone" size={24} color="#666" />
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: responsiveWidth(4),
        backgroundColor: '#F0F0F0',
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        minHeight: 60,

    },
    attachmentButton: {
        padding: 8,
        marginRight: 4,
        marginBottom: 8,
    },
    emojiButton: {
        padding: 8,
        marginRight: 4,
        marginBottom: 8,
    },
    textInput: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: Platform.OS === 'ios' ? 10 : 8,
        fontSize: responsiveFontSize(1.8),
        maxHeight: 100,
        minHeight: 40,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginBottom: 8,
        textAlignVertical: 'center',
    },
    sendButton: {
        padding: 8,
        marginLeft: 4,
        marginBottom: 8,
    },
    micButton: {
        padding: 8,
        marginLeft: 4,
        marginBottom: 8,
    },
});

export default MessageInput;