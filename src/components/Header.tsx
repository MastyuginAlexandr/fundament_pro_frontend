import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { authFailed, authLoadingFinished, authLoadingStarted, logoutSuccess } from '../store/authSlice';
import { manualApi } from '../shared/api/manual';
import { getErrorMessage } from '../store/utils';
import '../styles/main_page.css';

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, loading } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    dispatch(authLoadingStarted());
    try {
      await manualApi.logout();
      dispatch(logoutSuccess());
      navigate('/');
    } catch (error) {
      dispatch(authFailed(getErrorMessage(error, 'Не удалось выполнить выход')));
    } finally {
      dispatch(authLoadingFinished());
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <Navbar expand="lg" className="w-100 header-navbar" style={{ backgroundColor: 'transparent' }}>
          <Container fluid className="header-container">
            <Navbar.Brand as={Link} to="/" className="header-title">
              ФундаментПро
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar-nav" />
            <Navbar.Collapse id="main-navbar-nav">
              <Nav className="ms-auto header-nav align-items-lg-center">
                <Nav.Link as={Link} to="/soils" className="header-action-btn">
                  Грунты
                </Nav.Link>
                {isAuthenticated ? (
                  <>
                    <Nav.Link as={Link} to="/foundations" className="header-action-btn">
                      Фундаменты
                    </Nav.Link>
                    <Nav.Link as={Link} to="/profile" className="header-action-btn">
                      Профиль
                    </Nav.Link>
                    <button type="button" className="header-action-btn" onClick={handleLogout} disabled={loading}>
                      {loading ? 'Выход...' : 'Выход'}
                    </button>
                  </>
                ) : (
                  <>
                    <Nav.Link as={Link} to="/register" className="header-action-btn">
                      Регистрация
                    </Nav.Link>
                    <Nav.Link as={Link} to="/login" className="header-action-btn">
                      Вход
                    </Nav.Link>
                  </>
                )}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    </header>
  );
}
