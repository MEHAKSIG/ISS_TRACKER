import React from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ImageBackground,
    Image,
    TouchableOpacity,
    Linking
} from "react-native";

const ContactsScreen = () => {
    const handleLinkedInPress = () => {
        Linking.openURL('https://www.linkedin.com/in/mehakseth2210/'); // Open LinkedIn profile
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea} />
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1707588884072-341de7a062ec?q=80&w=2047&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
                style={styles.backgroundImage}
            >
                <Text style={styles.title}>Connect With Me</Text>
                <View style={styles.profileContainer}>
                    <Image
                        source={require('../assets/profile_photo.jpg')} // Replace with your chosen profile image URL
                        style={styles.profileImage}
                    />
                </View>
                <Text style={styles.name}>Mehak Seth</Text>
                <View style={styles.contactContainer}>
                    <Text style={styles.contactText}>📞 Contact No: <Text style={styles.contactInfo}>9910072393</Text></Text>
                    <Text style={styles.contactText}>✉️ Email: <Text style={styles.contactInfo}>mehakseth2210@gmail.com</Text></Text>
                </View>
                <TouchableOpacity style={styles.button} onPress={handleLinkedInPress}>
                    <Text style={styles.buttonText}>Connect on LinkedIn</Text>
                </TouchableOpacity>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 0,
    },
    backgroundImage: {
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFA500',
        marginBottom: 20,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 10,
    },
    profileContainer: {
        width: 150,
        height: 150,
        borderRadius: 75,
        overflow: 'hidden',
        borderWidth: 3,
        borderColor: '#FFA500',
        backgroundColor: 'rgba(255, 255, 255, 0.2)', // Light background for blending effect
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5, // Shadow effect for elevation
    },
    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 75, // Circular shape
        resizeMode: 'cover', // Maintain aspect ratio
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 10,
        marginTop: 5,
    },
    contactContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    contactText: {
        fontSize: 18,
        color: '#FFA500',
    },
    contactInfo: {
        fontWeight: 'bold',
        color: 'white',
    },
    button: {
        backgroundColor: '#FFA500',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        elevation: 3, // Adding shadow effect for elevation
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default ContactsScreen;
