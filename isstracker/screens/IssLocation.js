import React, { Component } from 'react';
import {
	Text,
	View,
	StyleSheet,
	ImageBackground,
	StatusBar,
	SafeAreaView,
	Image,
	Platform,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import axios from 'axios';

export default class IssLocationScreen extends Component {
	constructor(props) {
		super(props);
		this.state = {
			location: {},
		};
	}

	componentDidMount() {
		this.getIssLocation();
	}

	getIssLocation = () => {
		axios
			.get('https://api.wheretheiss.at/v1/satellites/25544')
			.then((response) => {
				this.setState({ location: response.data });
			})
			.catch((error) => {
				Alert.alert(error.message);
			});
	};

	render() {
		if (Object.keys(this.state.location).length === 0) {
			return (
				<View style={styles.loadingContainer}>
					<Text style={styles.loadingText}>Loading...</Text>
				</View>
			);
		} else {
			return (
				<View style={styles.container}>
					<SafeAreaView style={styles.droidSafeArea} />
					<ImageBackground
						source={require('../assets/bg.png')}
						style={styles.backgroundImage}>
						<View style={styles.titleContainer}>
							<Text style={styles.titleText}>ISS Location</Text>
						</View>
						<View style={styles.mapContainer}>
							<MapView
								style={styles.map}
								region={{
									latitude: this.state.location.latitude,
									longitude: this.state.location.longitude,
									latitudeDelta: 100,
									longitudeDelta: 100,
								}}>
								<Marker
									coordinate={{
										latitude: this.state.location.latitude,
										longitude: this.state.location.longitude,
									}}>
									<Image
										source={require('../assets/iss_icon.png')}
										style={styles.markerIcon}
									/>
								</Marker>
							</MapView>
						</View>
						<View style={styles.infoContainer}>
							<Text style={styles.infoText}>
								Latitude: {this.state.location.latitude.toFixed(2)}
							</Text>
							<Text style={styles.infoText}>
								Longitude: {this.state.location.longitude.toFixed(2)}
							</Text>
							<Text style={styles.infoText}>
								Altitude (KM): {this.state.location.altitude.toFixed(2)}
							</Text>
							<Text style={styles.infoText}>
								Velocity (KM/H): {this.state.location.velocity.toFixed(2)}
							</Text>
						</View>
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
		marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
	},
	backgroundImage: {
		flex: 1,
		resizeMode: 'cover',
		justifyContent: 'space-between',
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
	titleContainer: {
		flex: 0.15,
		justifyContent: 'center',
		alignItems: 'center',
	},
	titleText: {
		fontSize: 34,
		fontWeight: 'bold',
		color: '#FFA500',
		textShadowColor: 'rgba(0, 0, 0, 0.75)',
		textShadowOffset: { width: 2, height: 2 },
		textShadowRadius: 10,
	},
	mapContainer: {
		flex: 0.7,
		marginHorizontal: 10,
		borderRadius: 20,
		overflow: 'hidden',
		borderWidth: 1,
		borderColor: '#FFA500',
	},
	map: {
		width: '100%',
		height: '100%',
	},
	markerIcon: {
		height: 60,
		width: 60,
	},
	infoContainer: {
		flex: 0.25,
		backgroundColor: 'rgba(0, 0, 0, 0.7)',
		borderTopLeftRadius: 30,
		borderTopRightRadius: 30,
		padding: 20,
		justifyContent: 'space-evenly',
	},
	infoText: {
		fontSize: 18,
		color: '#FFF',
		fontWeight: 'bold',
		textShadowColor: 'rgba(0, 0, 0, 0.5)',
		textShadowOffset: { width: 1, height: 1 },
		textShadowRadius: 2,
	},
});
