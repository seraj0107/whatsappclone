
import { View, Text, TouchableOpacity, TextInput, FlatList, ScrollView, Image, Alert } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from '../chapUi/chatuistyle/Chatuistyle';
import { useNavigation } from '@react-navigation/native';
import ProfileImagePreviewModal from '../chapUi/ProfileImagePreviewModal';

const Chatui = () => {
  const navigation = useNavigation()
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedUserName, setSelectedUserName] = useState('');
  const [selectedUserData, setSelectedUserData] = useState(null);

  const chatData = [
    {
      id: '1',
      name: 'Comatozze',
      lastMessage: 'Hey! How are you doing?',
      time: '10:30 AM',
      unreadCount: 2,
      profilePic: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Ut5-QVvjfSiL8btd6LP0e65goS7ciwPrKA&s',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      lastMessage: 'Can you send me those files?',
      time: 'Yesterday',
      unreadCount: 0,
      profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: '3',
      name: 'Team Group',
      lastMessage: 'Meeting at 3 PM',
      time: '09:15 AM',
      unreadCount: 5,
      profilePic: 'https://i.pravatar.cc/150?img=68',
      isGroup: true,
    },
    {
      id: '4',
      name: 'Subhransu Gandua..',
      lastMessage: 'See you tomorrow!',
      time: 'Yesterday',
      unreadCount: 0,
      profilePic: 'https://media.licdn.com/dms/image/v2/D4D03AQEQ4KUYbZKvNQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1690540924820?e=1762992000&v=beta&t=NQODsRJjo1Fqcx-2RW6rYucQMZ_QTqGjHea4ZXkvngk',
    },
    {
      id: '5',
      name: 'Gourav Gandu',
      lastMessage: 'Did you check the update?',
      time: '2:45 PM',
      unreadCount: 1,
      profilePic: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: '6',
      name: 'Rahul Verma',
      lastMessage: 'Thanks for your help!',
      time: '11:20 AM',
      unreadCount: 0,
      profilePic: 'https://randomuser.me/api/portraits/men/45.jpg',
    },
    {
      id: '7',
      name: 'Anjali Patel',
      lastMessage: 'Let me know when you are free',
      time: 'Monday',
      unreadCount: 3,
      profilePic: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
    {
      id: '8',
      name: 'Dev Squad',
      lastMessage: 'Code review at 5 PM',
      time: '4:00 PM',
      unreadCount: 7,
      profilePic: 'https://i.pravatar.cc/150?img=70',
      isGroup: true,
    },
    {
      id: '9',
      name: 'Sneha Reddy',
      lastMessage: 'Happy Birthday! 🎉',
      time: '08:15 AM',
      unreadCount: 0,
      profilePic: 'https://randomuser.me/api/portraits/women/65.jpg',
    },
    {
      id: '10',
      name: 'Amit Kumar',
      lastMessage: 'The project looks great',
      time: 'Sunday',
      unreadCount: 0,
      profilePic: 'https://randomuser.me/api/portraits/men/54.jpg',
    },
  ];

  const filters = ['All', 'Unread', 'Favourites', 'Group'];

  const getInitials = (name) => {
    const words = name.trim().split(' ');
    if (words.length === 1) {
      return (words[0][0] + words[0][words[0].length - 1]).toUpperCase();
    } else {
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
  };

  // Handle profile picture press
  const handleProfilePicPress = (item) => {
    if (item.profilePic) {
      setSelectedImage(item.profilePic);
      setSelectedUserName(item.name);
      setSelectedUserData(item);
      setModalVisible(true);
    }
  };

  // Handle voice call from modal
  const handleVoiceCall = () => {
    if (selectedUserData) {
      Alert.alert(
        'Voice Call',
        `Start voice call with ${selectedUserData.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Call',
            onPress: () => {
              // Navigate to voice call or implement voice call logic
              Alert.alert('Calling', `Calling ${selectedUserData.name}...`)
            }
          }
        ]
      )
    }
  };

  // Handle video call from modal
  const handleVideoCall = () => {
    if (selectedUserData) {
      Alert.alert(
        'Video Call',
        `Start video call with ${selectedUserData.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Call',
            onPress: () => {
              // Navigate to video call screen
              navigation.navigate('chatwithpersion', { data: selectedUserData })
            }
          }
        ]
      )
    }
  };

  // Handle message from modal
  const handleMessage = () => {
    if (selectedUserData) {
      navigation.navigate('chatwithpersion', { data: selectedUserData })
    }
  };

  const renderChatItem = ({ item }) => (
    <TouchableOpacity style={styles.chatItem}
      onPress={() => navigation.navigate('chatwithpersion', { data: item })}
    >
      <TouchableOpacity
        style={styles.profilePicContainer}
        onPress={() => handleProfilePicPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.profilePic}>
          {item.profilePic ? (
            <Image source={{ uri: item.profilePic }} style={styles.profileImage} />
          ) : item.isGroup ? (
            <MaterialCommunityIcons name="account-group" size={30} color="#fff" />
          ) : (
            <Text style={styles.initialsText}>{getInitials(item.name)}</Text>
          )}
        </View>
      </TouchableOpacity>

      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <View style={styles.chatFooter}>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color="#8696a0" style={styles.searchIcon} />
          <TextInput
            placeholder='Search...'
            style={styles.searchInput}
            placeholderTextColor="#8696a0"
          />
        </View>

        {/* Profile Image Preview Modal */}
        <ProfileImagePreviewModal
          visible={modalVisible}
          imageUri={selectedImage}
          userName={selectedUserName}
          onClose={() => setModalVisible(false)}
          onVoiceCall={handleVoiceCall}
          onVideoCall={handleVideoCall}
          onMessage={handleMessage}
        />

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  selectedFilter === filter && styles.filterButtonActive
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text style={[
                  styles.filterText,
                  selectedFilter === filter && styles.filterTextActive
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.addButton}>
              <MaterialCommunityIcons name="plus" size={20} color="#25D366" />
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Archived Section */}
        <TouchableOpacity style={styles.archivedContainer}>
          <MaterialCommunityIcons name="archive-arrow-down-outline" size={24} color="#25D366" />
          <Text style={styles.archivedText}>Archived</Text>
        </TouchableOpacity>

        {/* Chat List */}
        <FlatList
          data={chatData}
          renderItem={renderChatItem}
          keyExtractor={(item) => item.id}
          style={styles.chatList}
        />
      </View>
    </>
  );
};

export default Chatui;



