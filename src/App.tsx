import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import SoilsList from './pages/SoilsList';
import SoilDetails from './pages/SoilDetails';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main_page.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/soils" element={<SoilsList />} />
          <Route path="/soils/:id" element={<SoilDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

