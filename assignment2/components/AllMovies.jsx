import { ScrollView } from "react-native";
import MovieCard from "./MovieCard.jsx";

export default function AllMovies(props) {
  return (
    <ScrollView>
      {props.moviesData.map((movie) => (
        <MovieCard onToggleFavorite={props.setMoviesData} key={movie.id} {...movie} />
      ))}
    </ScrollView>
  );
}
