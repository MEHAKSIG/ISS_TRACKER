import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ImageBackground, Modal, Button, Dimensions, FlatList, ActivityIndicator, ScrollView } from 'react-native';
import axios from 'axios';

export default function UpdatesScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [nasaArticle, setNasaArticle] = useState(null);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Placeholder image in case the API image fails to load
  const placeholderImage = 'https://images.pexels.com/photos/2152/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';

  // Static Data for Articles and Images
  const articles = [
    {
      id: '1',
      title: 'SpaceX Launches New Rocket',
      description: 'SpaceX successfully launches its latest rocket into orbit.',
      content: 'SpaceX has made yet another milestone with its latest rocket launch. This marks a new era of space exploration, bringing us closer to a permanent human presence in space.',
      imageUrl: 'https://images.unsplash.com/photo-1484600899469-230e8d1d59c0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: '2',
      title: 'NASA Discovers Water on Mars',
      description: 'NASA has found evidence of water beneath the surface of Mars.',
      content: 'The discovery of water on Mars is monumental. It could potentially support human life on the red planet, opening new opportunities for exploration and settlement.',
      imageUrl: 'https://images.unsplash.com/photo-1587296968460-e8bf055d31a8?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  const images = [
    {
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1657344956545-8f49e1b1f661?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1541873676-a18131494184?q=80&w=1918&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  const spaceFacts = [
    {
      id: '1',
      fact: 'The Sun is 93 million miles away from the Earth.',
    },
    {
      id: '2',
      fact: 'A day on Venus is longer than a year on Venus.',
    },
    {
      id: '3',
      fact: 'There are more stars in the universe than grains of sand on Earth.',
    },
  ];

  useEffect(() => {
    const fetchNasaArticle = async () => {
      try {
        const response = await axios.get('https://api.nasa.gov/planetary/apod?api_key=BdqbqAeEVFevzPoe6JILgc7XmrbkqHDB9X0Ix1Xv');
        const article = {
          id: '3', // Unique ID for this article
          title: response.data.title,
          description: response.data.explanation.substring(0, 100) + '...',
          content: response.data.explanation,
          imageUrl: response.data.url,
        };
        setNasaArticle(article);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    const fetchNews = async () => {
      try {
        const response = await axios.get('https://newsapi.org/v2/everything?q=space&apiKey=7e56c0b7efa144989b8af785b5057beb');
        const newsArticles = response.data.articles.map((item, index) => ({
          id: index.toString(),
          title: item.title,
          date: item.publishedAt.split('T')[0],
          description: item.description,
          imageUrl: item.urlToImage || placeholderImage,
          content: item.content,
        }));
        setNews(newsArticles);
      } catch (error) {
        console.error(error);
      }
    };

    fetchNasaArticle();
    fetchNews();
  }, []);

  const openModal = (article) => {
    setSelectedArticle(article);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedArticle(null);
  };

  const renderArticle = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => openModal(item)}>
      <Image source={{ uri: item.imageUrl || placeholderImage }} style={styles.media} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description} numberOfLines={3}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  const renderNews = ({ item }) => (
    <TouchableOpacity style={styles.newsCard} onPress={() => openModal(item)}>
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.date}>{item.date}</Text>
    </TouchableOpacity>
  );

  const renderImage = ({ item }) => (
    <View style={styles.imageCard}>
      <Image source={{ uri: item.imageUrl || placeholderImage }} style={styles.image} />
    </View>
  );

  const renderSpaceFact = ({ item }) => (
    <View style={styles.factCard}>
      <Text style={styles.factText}>{item.fact}</Text>
    </View>
  );

  return (
    <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1443926818681-717d074a57af?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} style={styles.backgroundImage}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <Text style={styles.pageTitle}>Updates</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#FFA500" />
          ) : (
            <>
              {/* Articles Section */}
              <Text style={styles.sectionTitle}>Articles</Text>
              <FlatList
                data={nasaArticle ? [...articles, nasaArticle] : articles}
                renderItem={renderArticle}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              />

              {/* News Section */}
              <Text style={styles.sectionTitle}>News</Text>
              <FlatList
                data={news}
                renderItem={renderNews}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              />

              {/* Images Section */}
              <Text style={styles.sectionTitle}>Images</Text>
              <FlatList
                data={images}
                renderItem={renderImage}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              />

              {/* Space Facts Section */}
              <Text style={styles.sectionTitle}>Space Facts</Text>
              <FlatList
                data={spaceFacts}
                renderItem={renderSpaceFact}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
              />
            </>
          )}
        </View>

        {/* Full-Screen Modal without Scrollbars */}
        <Modal animationType="slide" transparent={false} visible={modalVisible} onRequestClose={closeModal}>
          <ScrollView contentContainerStyle={styles.fullscreenModal}>
            <Image source={{ uri: selectedArticle?.imageUrl || placeholderImage }} style={styles.detailMedia} />
            <Text style={styles.detailTitle}>{selectedArticle?.title}</Text>
            <Text style={styles.detailDescription}>{selectedArticle?.content}</Text>
            <Button title="Close" onPress={closeModal} color="#FFA500" />
          </ScrollView>
        </Modal>
      </ScrollView>
    </ImageBackground>
  );
}

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: 20, // Ensure padding at the bottom for better scroll experience
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  content: {
    paddingVertical: 20,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFA500',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 50, // Added margin-top to push the title down
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFA500',
    marginBottom: 10,
    marginLeft: 20,
  },
  horizontalList: {
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Darker transparent background for the card
    borderRadius: 15,
    padding: 20,
    marginRight: 15,
    width: 300,
    alignItems: 'center',
  },
  media: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
  },
  newsCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Darker transparent background for news cards
    borderRadius: 15,
    padding: 20,
    marginRight: 15,
    width: 250,
    alignItems: 'center',
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 5,
    textAlign: 'center',
  },
  date: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
  },
  imageCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Darker transparent background for images
    borderRadius: 15,
    marginRight: 15,
    width: 250,
    height: 200,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  factCard: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Darker transparent background for space facts
    borderRadius: 15,
    padding: 20,
    marginRight: 15,
    width: 300,
    alignItems: 'center',
  },
  factText: {
    fontSize: 18,
    color: '#FFA500',
    textAlign: 'center',
  },
  fullscreenModal: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000', // Dark background for the full-screen modal
    padding: 20,
  },
  detailMedia: {
    width: '100%',
    height: height * 0.4,
    borderRadius: 10,
    marginBottom: 20,
  },
  detailTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF8C00',
    marginBottom: 20,
    textAlign: 'center',
  },
  detailDescription: {
    fontSize: 18,
    color: '#fff',
    lineHeight: 24,
    textAlign: 'justify',
  },
});
