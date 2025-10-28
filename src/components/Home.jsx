
import React, { useState, useEffect, useMemo, useContext, useCallback, useRef } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Alert,
    Platform,
    Modal,
    Dimensions,
    ActivityIndicator,
    RefreshControl,
    useWindowDimensions

} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AntDesign from "react-native-vector-icons/AntDesign";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import { hrm_app } from "@env";
import ImageViewer from 'react-native-image-zoom-viewer';
import LinearGradient from 'react-native-linear-gradient';
import moment from "moment";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from "axios";
import NavBar from '../navigation/NavBar'

import { SafeAreaView } from 'react-native-safe-area-context';

const Home = () => {
    const navigation = useNavigation();
    const [empProfileData, setEmpProfileData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isImageViewVisible, setIsImageViewVisible] = useState(false);
    const [imageIndex, setImageIndex] = useState(0);
    const [loadingImages, setLoadingImages] = useState({});


    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

    const scrollRef = useRef(null);
    const [currentAdIndex, setCurrentAdIndex] = useState(0);
    const autoScrollTimer = useRef(null);
    const isManualScrolling = useRef(false);
    const lastManualScrollTime = useRef(0);

    // Announcement 
    const [announcements, setAnnouncements] = useState([]);
    const [announcementLoading, setAnnouncementLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);
    const [pendingCount, setPendingCount] = useState()
    const fetchEmployeeProfile = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${hrm_app}/auth/emp-profileData`);
            setEmpProfileData(response?.data?.data || null);
        } catch (error) {
            const errorMessage =
                error?.response?.data?.message ||
                error.message ||
                "Failed to fetch employee profile data";
            Alert.alert("Error", errorMessage);
        } finally {
            setIsLoading(false);
        }
    };


    const fetchAnnouncements = async () => {
        setAnnouncementLoading(true);
        try {
            const response = await axios.get(`${hrm_app}/common/view-announcement`, {
                params: { status: "Published" }
            });


            const allAnnouncements = Array.isArray(response?.data?.data)
                ? response.data.data
                : [];

            // Sort announcements by publishedAt (latest first)
            const sorted = [...allAnnouncements].sort((a, b) =>
                moment(b.publishedAt).valueOf() - moment(a.publishedAt).valueOf()
            );

            // Take only latest 5
            const latestFive = sorted.slice(0, 5);

            setAnnouncements(allAnnouncements);
            setFilteredAnnouncements(latestFive);
        } catch (error) {
            let errorMessage = "Something went wrong, please try again later.";
            if (error?.response) {
                const status = error.response.status;
                switch (status) {
                    case 400: errorMessage = "Bad Request – Please check your input."; break;
                    case 401: errorMessage = "Unauthorized – Please login again."; break;
                    case 403: errorMessage = "Forbidden – You don't have access."; break;
                    case 404: errorMessage = "Not Found – No announcements available."; break;
                    case 500: errorMessage = "Server Error – Please try again later."; break;
                    case 503: errorMessage = "Service Unavailable – Try again in a few minutes."; break;
                    default: errorMessage = error?.response?.data?.message || errorMessage;
                }
            } else if (error?.request) {
                errorMessage = "No response from server. Check your internet connection.";
            } else {
                errorMessage = error.message || errorMessage;
            }
            console.log("Error fetching announcements:", errorMessage);
        } finally {
            setAnnouncementLoading(false);
        }
    };



    const getpendingCountData = async () => {
        try {
            const response = await axios.get(`${hrm_app}/report/get-coordinatorPendingCount`);
            setPendingCount(response?.data)
            console.log("show the api response here", response?.data)
        } catch (error) {
            console.log("Somthing is worng", error?.response?.data?.message);
        }
    }



    useEffect(() => {
        fetchEmployeeProfile();
        fetchAnnouncements();
        getpendingCountData()
    }, []);



    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await Promise.all([fetchEmployeeProfile(), fetchAnnouncements()]);
        } catch (error) {
            console.log("Error during refresh:", error);
        } finally {
            setRefreshing(false);
        }
    }, []);

    const toggleImageView = () => {
        setIsImageViewVisible(!isImageViewVisible);
    };

    // Clear existing auto-scroll timer
    const clearAutoScrollTimer = () => {
        if (autoScrollTimer.current) {
            clearInterval(autoScrollTimer.current);
            autoScrollTimer.current = null;
        }
    };

    // Start auto-scroll timer
    const startAutoScrollTimer = () => {
        if (filteredAnnouncements.length > 1) {
            clearAutoScrollTimer();
            autoScrollTimer.current = setInterval(() => {
                // Don't auto-scroll if user is manually scrolling
                if (isManualScrolling.current) return;

                // Don't auto-scroll if recent manual scroll (within 3 seconds)
                if (Date.now() - lastManualScrollTime.current < 3000) return;

                const nextIndex = (currentAdIndex + 1) % filteredAnnouncements.length;
                if (scrollRef.current) {
                    scrollRef.current.scrollTo({
                        x: nextIndex * (screenWidth - 10), // Match slide width
                        animated: true
                    });
                }
                setCurrentAdIndex(nextIndex);
            }, 5000);
        }
    };


    useEffect(() => {
        startAutoScrollTimer();
        return () => clearAutoScrollTimer();
    }, [currentAdIndex, screenWidth, filteredAnnouncements.length]);

    const handleImageLoadStart = (id) => {
        setLoadingImages(prev => ({ ...prev, [id]: true }));
    };

    const handleImageLoadEnd = (id) => {
        setLoadingImages(prev => ({ ...prev, [id]: false }));
    };

    // Handle announcement click
    const handleAnnouncementClick = (id) => {
        navigation.navigate("showannoucement", { id });
    };

    // Enhanced scroll handling
    const handleScrollBegin = () => {
        isManualScrolling.current = true;
        clearAutoScrollTimer();
    };

    const handleScrollEnd = (event) => {
        const { contentOffset } = event.nativeEvent;
        const slideWidth = screenWidth - 10;
        const index = Math.round(contentOffset.x / slideWidth);


        const validIndex = Math.max(0, Math.min(index, filteredAnnouncements.length - 1));

        if (validIndex !== currentAdIndex) {
            setCurrentAdIndex(validIndex);
        }

        isManualScrolling.current = false;
        lastManualScrollTime.current = Date.now();


        setTimeout(() => {
            startAutoScrollTimer();
        }, 100);
    };


    const handleMomentumScrollEnd = (event) => {
        const { contentOffset } = event.nativeEvent;
        const slideWidth = screenWidth - 10;
        const index = Math.round(contentOffset.x / slideWidth);
        const validIndex = Math.max(0, Math.min(index, filteredAnnouncements.length - 1));

        if (validIndex !== currentAdIndex) {
            setCurrentAdIndex(validIndex);
        }
    };

    // Render the Profile image and details
    const renderProfileImage = () => {
        if (empProfileData?.employeeAttachmentDetail?.photoAttachment) {
            return (
                <>
                    <TouchableOpacity
                        onPress={toggleImageView}
                        activeOpacity={0.8}
                    >
                        <Image
                            source={{ uri: empProfileData.employeeAttachmentDetail.photoAttachment }}
                            style={styles.profileImage}
                        />
                    </TouchableOpacity>

                    <Modal
                        visible={isImageViewVisible}
                        transparent={true}
                        onRequestClose={toggleImageView}
                    >
                        <View style={styles.fullscreenContainer}>
                            <ImageViewer
                                imageUrls={[{
                                    url: empProfileData?.employeeAttachmentDetail?.photoAttachment,
                                    width: screenWidth,
                                    height: screenHeight,
                                }]}
                                index={imageIndex}
                                enableSwipeDown={true}
                                onSwipeDown={toggleImageView}
                                onCancel={toggleImageView}
                                enablePreload={true}
                                saveToLocalByLongPress={false}
                                enableImageZoom={true}
                                flipThreshold={10}
                                maxOverflow={5}
                                renderHeader={() => (
                                    <TouchableOpacity
                                        style={styles.closeButton}
                                        onPress={toggleImageView}
                                    >
                                        <AntDesign name="close" size={28} color="white" />
                                    </TouchableOpacity>
                                )}
                                renderIndicator={() => null}
                                menuContext={{
                                    saveToLocal: 'Save to album',
                                    cancel: 'Cancel'
                                }}
                                style={styles.imageViewer}
                                loadingRender={() => (
                                    <View style={styles.loadingContainer}>
                                        <Text style={styles.loadingText}>Loading...</Text>
                                    </View>
                                )}
                            />
                        </View>
                    </Modal>
                </>
            );
        }
        return (
            <View style={styles.placeholderImage}>
                <Icon name="account-circle" size={60} color={'#ccc'} />
            </View>
        );
    };

    const quickActions = [
        {
            id: 1,
            icon: <Icon name="calendar-check" size={32} color="#4CAF50" />,
            text: "Attendance",
            onPress: () => navigation.navigate("attendanceshow"),
        },
        // {
        //   id: 2,
        //   icon: <Icon name="hand-coin" size={32} color="#2196F3" />,
        //   text: "Advance Request",
        //   onPress: () => navigation.navigate("advanceavvpovelrequest"),
        // },
        {
            id: 3,
            icon: <FontAwesome5 name="car-alt" size={32} color="#FF9800" />,
            text: "Travel Request",
            onPress: () => navigation.navigate("TravelRequest"),
        },
        {
            id: 4,
            icon: <Icon name="briefcase-check" size={32} color={'#824cafff'} />,
            text: "TA / DA ",
            onPress: () => navigation.navigate("taapprovelreq"),
        },
        {
            id: 5,
            icon: <Icon name="briefcase" size={32} color="#9C27B0" />,
            text: "Feed Back",
            onPress: () => navigation.navigate('feedback'),
        },
        {
            id: 6,
            icon: <Icon name="chat-outline" size={32} color="#000957" />,
            text: "Chat UI",
            onPress: () => navigation.navigate("chatuidasbord"),
        },
        {
            id: 7,
            icon: <MaterialCommunityIcons name="account-supervisor-circle" size={28} color={'#0835b1ff'} />,
            text: 'Coordinator Panel',
            onPress: () => navigation.navigate('coordinatordasbord', { countdata: pendingCount?.data }),
            count: pendingCount?.data?.totalCount,


        },
    ];

    // Handle indicator press
    const handleIndicatorPress = (index) => {
        clearAutoScrollTimer();
        isManualScrolling.current = true;
        lastManualScrollTime.current = Date.now();

        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                x: index * (screenWidth - 10), // Match slide width
                animated: true
            });
        }
        setCurrentAdIndex(index);

        // Restart auto-scroll after a delay
        setTimeout(() => {
            isManualScrolling.current = false;
            startAutoScrollTimer();
        }, 1000);
    };

    return (
        <>
        
        <SafeAreaView  edges={['top']} style={styles.safeArea}> 
            <View style={styles.container}>
                <View
                    style={{
                        marginLeft: 10,
                        backgroundColor: '#666',
                        width: 40,
                        height: 35,
                        borderRadius: 8,
                        marginBottom: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <MaterialCommunityIcons name="menu" size={32} color="#FFF" />
                </View>
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            colors={['#9267FF']}
                            tintColor={'#9267FF'}
                            progressBackgroundColor={'#f5f5f5'}
                        />
                    }
                >



                    {/* Announcement Section - Only show if there are announcements */}
                    {filteredAnnouncements.length > 0 && (
                        <View style={styles.advertisementMainContainer}>
                            <ScrollView
                                ref={scrollRef}
                                horizontal
                                pagingEnabled
                                showsHorizontalScrollIndicator={false}
                                onScrollBeginDrag={handleScrollBegin}
                                onScrollEndDrag={handleScrollEnd}
                                onMomentumScrollEnd={handleMomentumScrollEnd}
                                style={styles.advertisementScrollView}
                                contentContainerStyle={styles.scrollContentContainer}
                                decelerationRate="fast"
                                snapToInterval={screenWidth - 10}
                                snapToAlignment="center"
                                bounces={false}
                            >
                                {filteredAnnouncements.map((item, index) => (
                                    <TouchableOpacity
                                        key={item.id || index}
                                        onPress={() => handleAnnouncementClick(item.id)}
                                        activeOpacity={0.9}
                                        style={styles.touchableSlide}
                                    >
                                        <View style={styles.advertisementSlide}>
                                            {loadingImages[item.id] && (
                                                <View style={styles.imageLoading}>
                                                    <ActivityIndicator size="large" color="#fff" />
                                                </View>
                                            )}
                                            <Image
                                                source={{ uri: item?.attachment_url }}
                                                style={styles.advertisementImage}
                                                resizeMode='cover'
                                                onLoadStart={() => handleImageLoadStart(item?.id)}
                                                onLoadEnd={() => handleImageLoadEnd(item.id)}
                                                onError={() => handleImageLoadEnd(item.id)}
                                            />
                                            <LinearGradient
                                                colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.7)']}
                                                style={styles.gradientOverlay}
                                            />
                                            <View style={styles.advertisementContent}>
                                                <Text style={styles.advertisementTitle}>{item?.title}</Text>
                                                <Text style={styles.date}>{moment.utc(item.publishedAt).format('DD/MM/YYYY')}</Text>
                                                <Text style={styles.advertisementSubtitle}>{item?.subtitle}</Text>
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            {filteredAnnouncements.length > 1 && (
                                <View style={styles.indicatorsContainer}>
                                    {filteredAnnouncements?.map((_, i) => (
                                        <TouchableOpacity
                                            key={i}
                                            onPress={() => handleIndicatorPress(i)}
                                        >
                                            <View
                                                style={[
                                                    styles.indicator,
                                                    currentAdIndex === i && styles.activeIndicator
                                                ]}
                                            />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>
                    )}

                    {/* Profile Card Section */}
                    <View style={styles.profileCard}>
                        <View style={styles.profileCardInner}>
                            <View style={styles.profileImageContainer}>
                                {renderProfileImage()}
                            </View>

                            <View style={styles.profileInfo}>
                                <Text style={styles.profileName}>
                                    {empProfileData?.name || "N/A"}
                                </Text>
                                <Text style={styles.profileDetail}>
                                    <Text style={styles.bold}>Emp Code: </Text>
                                    {empProfileData?.employeeCode || "N/A"}
                                </Text>
                                <Text style={styles.profileDetail}>
                                    <Text style={styles.bold}>Emp PunchId: </Text>
                                    {empProfileData?.biometricPunchId || "N/A"}
                                </Text>
                                <Text style={styles.profileDetail}>
                                    <Text style={styles.bold}>Department: </Text>
                                    {empProfileData?.employeeWorkDetail?.department?.department ||
                                        "N/A"}
                                </Text>
                                <Text style={styles.profileDetail}>
                                    <Text style={styles.bold}>Designation: </Text>
                                    {empProfileData?.employeeWorkDetail?.designation?.name || "N/A"}
                                </Text>

                                <Text style={styles.profileDetail}>
                                    <Text style={styles.bold}>Coordinator Name: </Text>
                                    {empProfileData?.employeeWorkDetail?.empCoordinator?.name || "N/A"}
                                </Text>

                                <Text style={styles.profileDetail}>
                                    <Text style={styles.bold}>Coordinator No: </Text>
                                    {empProfileData?.employeeWorkDetail?.empCoordinator?.employeeWorkDetail?.companyPhoneNum || "N/A"}
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Quick Actions Section */}
                    <View style={styles.quickActions}>
                        {quickActions.map((action) => (
                            <TouchableOpacity
                                key={action.id}
                                style={styles.actionButton}
                                activeOpacity={0.7}
                                onPress={action.onPress}
                            >
                                <View style={styles.actionButtonContent}>
                                    {action.icon}
                                    <Text style={styles.actionText}>{action.text}</Text>
                                    {action.count ? (
                                        <View style={styles.contcontainer}>
                                            <Text style={styles.counttext}>{action.count}</Text>
                                        </View>
                                    ) : null}
                                </View>
                            </TouchableOpacity>
                        ))}

                    </View>

                </ScrollView>
            </View>
      </SafeAreaView>
        </>
    );
};


const styles =
    StyleSheet.create({
        safeArea: {
            flex: 1,
             backgroundColor: '#3b3b3aff',
     
        },
        container: {
            flex: 1,
            backgroundColor: "#EFEEEA",
            paddingTop: Platform.OS === "ios" ? 50 :5,
            paddingHorizontal: 5,
        },
        scrollContainer: {
            // marginTop: 9,
        },
        header: {
            backgroundColor: "#9267FF",
            padding: 15,
            borderRadius: 12,
            marginHorizontal: 5,
            marginTop: Platform.OS === "ios" ? 5 : 0,
            marginBottom: 20,
            ...Platform.select({
                ios: {
                    shadowColor: "#2C3E50",
                    shadowOffset: { width: 0, height: 5 },
                    shadowOpacity: 0.3,
                    shadowRadius: 6,
                },
            }),
            transform: [{ translateY: -3 }],
        },
        headerContent: {
            flexDirection: "row",
        },
        headerTitleContainer: {
            flex: 1,
            alignItems: "center",
            marginLeft: 40,
        },
        headerText: {
            color: "#fff",
            fontSize: 24,
            fontWeight: "bold",
            ...Platform.select({
                ios: {
                    textShadowColor: "rgba(0, 0, 0, 0.3)",
                    textShadowOffset: { width: 1, height: 1 },
                    textShadowRadius: 2,
                },
            }),
        },
        // Enhanced Advertisement Styles
        advertisementMainContainer: {
            height: 220,
            marginBottom: 10,
            marginHorizontal: 5,
        },
        advertisementScrollView: {
            height: 200,
            borderRadius: 10,
        },
        scrollContentContainer: {
            alignItems: 'center', // Ensures proper alignment
        },
        touchableSlide: {
            width: Dimensions.get('window').width - 10, // Match container margin
            height: 200,
        },
        advertisementSlide: {
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            borderRadius: 10,
            overflow: 'hidden',
        },
        advertisementImage: {
            width: '100%',
            height: '100%',
            position: 'absolute',
            borderRadius: 10,
        },
        imageLoading: {
            position: 'absolute',
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.3)',
            zIndex: 1,
            borderRadius: 10,
        },
        gradientOverlay: {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '50%',
        },
        advertisementContent: {
            position: 'absolute',
            bottom: 0,
            left: 20,
            right: 20,
            paddingBottom: 15,
        },
        advertisementTitle: {
            color: '#fff',
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 5,
            textShadowColor: 'rgba(0, 0, 0, 0.5)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 3,
        },
        advertisementSubtitle: {
            color: 'rgba(255,255,255,0.9)',
            fontSize: 14,
            textShadowColor: 'rgba(0, 0, 0, 0.3)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 2,
        },
        indicatorsContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
        },
        indicator: {
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: '#ccc',
            marginHorizontal: 4,
            transition: 'all 0.3s ease', // Smooth transition for indicator changes
        },
        activeIndicator: {
            width: 20,
            backgroundColor: '#9267FF',
        },
        date: {
            color: "#fff",
            fontSize: 12,
            marginBottom: 3,
            textShadowColor: 'rgba(0, 0, 0, 0.5)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 2,
        },
        // Profile Card Styles
        profileCard: {
            backgroundColor: "transparent",
            margin: 15,
            borderRadius: 16,
            ...Platform.select({
                ios: {
                    shadowColor: "#2C3E50",
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: 0.2,
                    shadowRadius: 10,
                },
            }),
        },
        profileCardInner: {
            backgroundColor: "#FFF",
            borderRadius: 16,
            padding: 20,
            borderWidth: 0,
            borderColor: "#FF9100",
            alignItems: "center",
            flexDirection: "row",
            transform: [{ translateY: -3 }],
        },
        profileImageContainer: {
            width: 90,
            height: 90,
            borderRadius: 45,
            marginRight: 20,
            backgroundColor: "#f5f5f5",
            justifyContent: "center",
            alignItems: "center",
            overflow: 'hidden',
            ...Platform.select({
                ios: {
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 3 },
                    shadowOpacity: 0.1,
                    shadowRadius: 10,
                },
            }),
            borderWidth: 1,
            borderColor: "rgba(185, 26, 26, 0.8)",
        },
        profileImage: {
            width: 84,
            height: 84,
            borderRadius: 42,
            resizeMode: "cover",
        },
        placeholderImage: {
            width: 84,
            height: 84,
            borderRadius: 42,
            backgroundColor: "#EAEDED",
            justifyContent: "center",
            alignItems: "center",
        },
        profileInfo: {
            flex: 1,
        },
        profileName: {
            fontSize: 20,
            fontWeight: "bold",
            color: "#2C3E50",
            marginBottom: 5,
        },
        profileDetail: {
            fontSize: 14,
            marginTop: 4,
            color: "#555",
        },
        bold: {
            fontWeight: "bold",
            color: "#34495E",
        },
        quickActions: {
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            padding: 15,
            marginBottom: 20,
        },
        actionButton: {
            backgroundColor: "white",
            borderRadius: 14,
            alignItems: "center",
            width: "45%",
            marginBottom: 20,
            paddingVertical: 20,
            borderWidth: 1,
            borderColor: "rgba(255, 255, 255, 0.5)",
            ...Platform.select({
                ios: {
                    shadowColor: "#2C3E50",
                    shadowOffset: { width: 0, height: 5 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                },
            }),
            transform: [{ translateY: -3 }],
        },
        actionButtonContent: {
            alignItems: "center",
            position: 'relative'
        },
        actionText: {
            marginTop: 10,
            fontSize: 15,
            fontWeight: "600",
            color: "#2C3E50",
        },
        fullscreenContainer: {
            flex: 1,
            backgroundColor: 'black',
            justifyContent: 'center',
        },
        contcontainer: {
            position: 'absolute',
            top: -10,
            right: -10,
            backgroundColor: '#f70404ff',
            borderRadius: 12,
            paddingHorizontal: 6,
            paddingVertical: 2,
            minWidth: 22,
            alignItems: 'center',
            justifyContent: 'center',
        },
        counttext: {
            color: '#fff',
            fontSize: 12,
            fontWeight: 'bold',
        },

        closeButton: {
            position: 'absolute',
            top: Platform.OS === 'ios' ? 50 : 30,
            right: 20,
            zIndex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            borderRadius: 20,
            padding: 8,
        },
        imageViewer: {
            flex: 1,
        },
        loadingContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'black',
        },
        loadingText: {
            color: 'white',
            fontSize: 16,
        },
    });



export default Home;
















