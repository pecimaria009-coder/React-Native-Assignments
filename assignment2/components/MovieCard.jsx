import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function MovieCard({
  id,
  title,
  year,
  genre,
  rating,
  poster,
  description,
  favorite,
  onToggleFavorite,
}) {
  const toggleFavorite = () => {
    onToggleFavorite(prev => prev.map(movie => movie.id === id ? { ...movie, favorite: !favorite } : movie ));
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: poster }} style={styles.poster} />
      <TouchableOpacity onPress={toggleFavorite} style={styles.favoriteButton}>
        <Ionicons
          name={favorite ? "star" : "star-outline"}
          size={40}
          color={favorite ? "gold" : "gray"}
        />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.year}>{year}</Text>
      <Text style={styles.genre}>{genre}</Text>
      <Text style={styles.rating}>{rating}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  year: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  genre: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  rating: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: "#333",
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
});
