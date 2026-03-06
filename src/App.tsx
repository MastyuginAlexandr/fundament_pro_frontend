import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import SoilsList from './pages/SoilsList';
import SoilDetails from './pages/SoilDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import FoundationsList from './pages/FoundationsList';
import FoundationDetails from './pages/FoundationDetails';
import { profileLoadingFinished, profileLoadingStarted, setAuthenticatedUser } from './store/authSlice';
import { fetchCartThunk } from './store/foundationsSlice';
import { useAppDispatch } from './store/hooks';
import { manualApi } from './shared/api/manual';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main_page.css';
import './styles/lab7.css';

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    let cancelled = false;
    const bootstrapMe = async () => {
      dispatch(profileLoadingStarted());
      try {
        const profile = await manualApi.me();
        if (!cancelled) {
          dispatch(setAuthenticatedUser(profile));
        }
      } catch {
        // guest mode remains default
      } finally {
        if (!cancelled) {
          dispatch(profileLoadingFinished());
        }
      }
    };
    void bootstrapMe();
    void dispatch(fetchCartThunk());
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return (
    <Router>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/soils" element={<SoilsList />} />
          <Route path="/soils/:id" element={<SoilDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/foundations" element={<FoundationsList />} />
          <Route path="/foundations/:id" element={<FoundationDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

