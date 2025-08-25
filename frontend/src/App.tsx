import './App.scss';
import './pages/home/Home'; 
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home';
import Measurements from './pages/measurements/Measurements';
import Statistics from './pages/statistics/Statistics';
import Weather from './pages/weather/Weather';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/measurements" element={<Measurements />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/weather" element={<Weather />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App;