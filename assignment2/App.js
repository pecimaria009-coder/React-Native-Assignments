import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AllMovies from './components/AllMovies.jsx'
import Favorites from './components/Favorites.jsx'
import movies from './movies/movies.js';
import { useState } from 'react';

const Tab = createBottomTabNavigator();

export default function App() {
  const [moviesData, setMoviesData] = useState(movies);

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Favorites">
          {() => <Favorites moviesData={moviesData} setMoviesData={setMoviesData} />}
        </Tab.Screen>
        <Tab.Screen name="All Movies">
          {() => <AllMovies moviesData={moviesData} setMoviesData={setMoviesData} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
