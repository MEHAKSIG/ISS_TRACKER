import React, { Component } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    Platform,
    StatusBar,
    Alert,
    FlatList,
    Image,
    ImageBackground,
    Dimensions
} from "react-native";
import axios from "axios";

export default class MeteorScreen extends Component {
    constructor(props) {
        super(props);
        this.state = {
            meteors: {},
        };
    }

    componentDidMount() {
        this.getMeteors();
    }

    getMeteors = () => {
        axios
            .get("https://api.nasa.gov/neo/rest/v1/feed?api_key=nAkq24DJ2dHxzqXyzfdreTvczCVOnwJuFLFq4bDZ")
            .then(response => {
                this.setState({ meteors: response.data.near_earth_objects });
            })
            .catch(error => {
                Alert.alert(error.message);
            });
    };

    renderItem = ({ item }) => {
        let meteor = item;

        let threatLevel;
        if (meteor.threat_score <= 30) {
            threatLevel = "Low";
        } else if (meteor.threat_score <= 75) {
            threatLevel = "Medium";
        } else {
            threatLevel = "High";
        }

        const closeApproachData = meteor.close_approach_data[0] || {};
        const relativeVelocity = closeApproachData.relative_velocity || {};
        const missDistance = closeApproachData.miss_distance || {};
        const estimatedDiameter = meteor.estimated_diameter.kilometers || {};

        const velocity = relativeVelocity.kilometers_per_hour
            ? parseFloat(relativeVelocity.kilometers_per_hour).toFixed(2)
            : "N/A";
        const minDiameter = estimatedDiameter.estimated_diameter_min
            ? estimatedDiameter.estimated_diameter_min.toFixed(2)
            : "N/A";
        const maxDiameter = estimatedDiameter.estimated_diameter_max
            ? estimatedDiameter.estimated_diameter_max.toFixed(2)
            : "N/A";
        const missDist = missDistance.kilometers
            ? parseFloat(missDistance.kilometers).toFixed(2)
            : "N/A";

        return (
            <View style={styles.cardContainer}>
                <View style={styles.threatMarkerContainer}>
                    <Text style={[styles.threatMarker,
                        threatLevel === "Low" ? styles.lowThreat :
                        threatLevel === "Medium" ? styles.mediumThreat :
                        styles.highThreat]}>{threatLevel}</Text>
                </View>
                <Text style={styles.cardTitle}>{meteor.name}</Text>
                <View style={styles.keyValueContainer}>
                    <Text style={styles.cardText}>Closest to Earth: <Text style={styles.cardInfo}>{closeApproachData.close_approach_date_full || "N/A"}</Text></Text>
                    <Text style={styles.cardText}>Min Diameter (KM): <Text style={styles.cardInfo}>{minDiameter}</Text></Text>
                    <Text style={styles.cardText}>Max Diameter (KM): <Text style={styles.cardInfo}>{maxDiameter}</Text></Text>
                    <Text style={styles.cardText}>Velocity (KM/H): <Text style={styles.cardInfo}>{velocity}</Text></Text>
                    <Text style={styles.cardText}>Miss Distance (KM): <Text style={styles.cardInfo}>{missDist}</Text></Text>
                </View>
            </View>
        );
    };

    keyExtractor = (item, index) => index.toString();

    render() {
        if (Object.keys(this.state.meteors).length === 0) {
            return (
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Loading...</Text>
                </View>
            );
        } else {
            let meteor_arr = Object.keys(this.state.meteors).map(meteor_date => {
                return this.state.meteors[meteor_date];
            });

            let meteors = [].concat.apply([], meteor_arr);
            meteors.forEach(element => {
                const closeApproachData = element.close_approach_data[0];
                if (closeApproachData && closeApproachData.miss_distance) {
                    let diameter = (element.estimated_diameter.kilometers.estimated_diameter_min + element.estimated_diameter.kilometers.estimated_diameter_max) / 2;
                    let threatScore = (diameter / closeApproachData.miss_distance.kilometers) * 1000000000;
                    element.threat_score = threatScore;
                }
            });

            meteors.sort((a, b) => b.threat_score - a.threat_score);
            meteors = meteors.slice(0, 10); // Show top 10 meteors

            return (
                <View style={styles.container}>
                    <SafeAreaView style={styles.droidSafeArea} />
                    <ImageBackground
                        source={require("../assets/meteor_bg3.png")} // Single background image
                        style={styles.backgroundImage}
                    >
                        <Text style={styles.pageTitle}>Meteor Watch: Earth's Closest Encounters</Text>
                        <FlatList
                            keyExtractor={this.keyExtractor}
                            data={meteors}
                            renderItem={this.renderItem}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.listContainer}
                        />
                    </ImageBackground>
                </View>
            );
        }
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    droidSafeArea: {
        marginTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    },
    backgroundImage: {
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'center',
    },
    pageTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFA500',
        textAlign: 'center',
        marginVertical: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    loadingText: {
        fontSize: 18,
        color: '#FFA500',
        fontWeight: 'bold',
    },
    cardContainer: {
        borderRadius: 15,
        padding: 15,
        marginRight: 15,
        width: 360,
        height: 350,
        alignItems: 'flex-start',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        elevation: 5,
        marginTop: 100,
    },
    threatMarkerContainer: {
        position: 'absolute',
        top: 10,
        right: 10,
    },
    threatMarker: {
        padding: 5,
        borderRadius: 5,
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    lowThreat: {
        backgroundColor: 'green',
    },
    mediumThreat: {
        backgroundColor: 'orange',
    },
    highThreat: {
        backgroundColor: 'red',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 10,
    },
    cardText: {
        fontSize: 16,
        color: '#FFA500',
        marginBottom: 2,
    },
    cardInfo: {
        fontSize: 16,
        color: 'white',
        marginBottom: 5,
    },
    listContainer: {
        paddingHorizontal: 10,
        justifyContent: 'center',
    },
});
