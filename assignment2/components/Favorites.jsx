import { ScrollView } from 'react-native';
import MovieCard from '../components/MovieCard.jsx';

export default function Favorites(props) {

  return (
    <ScrollView>
      {props.moviesData.filter(movie => movie.favorite).map((movie) => (
        <MovieCard onToggleFavorite={props.setMoviesData} key={movie.id} {...movie} />
      ))}
    </ScrollView>
  );
}