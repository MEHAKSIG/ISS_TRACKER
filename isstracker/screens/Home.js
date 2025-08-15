import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, FlatList, ImageBackground } from 'react-native';

export default function App({ navigation }) {
  const data = [
    {
      id: '1',
      title: 'ISS Location',
      image: 'https://plus.unsplash.com/premium_photo-1680391380675-1ae9a75b7422?q=80&w=1964&auto=format&fit=crop',
      description: 'Track the current location of the International Space Station (ISS) in real-time.',
      navigateTo: 'IssLocation',
    },
    {
      id: '2',
      title: 'Meteors',
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Explore upcoming meteor showers and celestial events in the night sky.',
      navigateTo: 'Meteors',
    },
    {
      id: '3',
      title: 'Updates',
      image: 'https://plus.unsplash.com/premium_photo-1679355750936-77b24a624ed2?q=80&w=1940&auto=format&fit=crop',
      description: 'Get the latest updates on space missions, launches, and discoveries.',
      navigateTo: 'Updates',
    },
  ];

  const quotes = [
    "The cosmos is within us. We are made of star-stuff. - Carl Sagan",
    "Look up at the stars and not down at your feet. - Stephen Hawking",
    "Space exploration is a force of nature unto itself. - Neil deGrasse Tyson",
    "Across the sea of space, the stars are other suns. - Carl Sagan",
  ];

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.issImage} />
      <View style={styles.overlay}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.info}>{item.description}</Text>
        <TouchableOpacity
          style={styles.exploreBtn}
          onPress={() => navigation.navigate(item.navigateTo)}
        >
          <Text style={styles.exploreBtnText}>Explore</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1696552004842-8c72b901e2a8?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} // Sample background image
        style={styles.backgroundImage}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>
              Explore the <Text style={styles.headingSpan}>Cosmos</Text>
            </Text>
            <Text style={styles.subHeading}>
              Look up at the stars and not down at your feet.
            </Text>
          </View>
        </View>

        {/* Scrollable Cards */}
        <View style={styles.cardsSection}>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardContainer}
          />
        </View>

        {/* Quote Section */}
        <View style={styles.quoteSection}>
          <View style={styles.quoteContainer}>
            <Text style={styles.quoteText}>{quotes[currentQuoteIndex]}</Text>
          </View>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => navigation.navigate('IssLocation')}>
            <Text style={styles.navLink}>ISS Location</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Meteors')}>
            <Text style={styles.navLink}>Meteors</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Updates')}>
            <Text style={styles.navLink}>Updates</Text>
          </TouchableOpacity>
           <TouchableOpacity onPress={() => navigation.navigate('Contact')}>
            <Text style={styles.navLink}>Contact</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 50,
    alignItems: 'center',
  },
 
  heading: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  headingSpan: {
    color: '#FFA500',
  },
  subHeading: {
    fontSize: 16,
    color: '#ccc',
    marginTop: 5,
    textAlign: 'center',
  },
  cardsSection: {
    marginTop: 30,
  },
  cardContainer: {
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  card: {
    width: 280,
    height: 400,
    borderRadius: 15,
    marginHorizontal: 15,
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
    elevation: 5,
    marginLeft:50,
    marginRight:40
  },
  issImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  cardTitle: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 10,
    fontWeight: 'bold',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  exploreBtn: {
    backgroundColor: '#FFA500',
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginTop: 10,
    alignSelf: 'center',
  },
  exploreBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  info: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 10,
  },
  quoteSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  quoteContainer: {
   backgroundColor: 'rgba(255, 165, 0, 0.4)', // Semi-transparent white background
  padding: 20,
  borderRadius: 15,
  width: '90%',
  alignItems: 'center',
  justifyContent: 'center',
},

  quoteText: {
    color: 'white',
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    fontWeight:'bold'
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingVertical: 20,
  },
  navLink: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
