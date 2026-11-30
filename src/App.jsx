import cities from './cities.json';
import CityAutocomplete from './components/CityAutocomplete';

function App() {
  return <CityAutocomplete cities={cities} />;
}

export default App;
