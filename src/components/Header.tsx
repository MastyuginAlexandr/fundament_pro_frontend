import { Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import '../styles/main_page.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Navbar expand="lg" className="w-100" style={{ backgroundColor: 'transparent' }}>
          <Container fluid style={{ maxWidth: '1280px', padding: '0 1rem' }}>
            <Navbar.Brand as={Link} to="/" className="header-title">
              ФундаментПро
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/soils">
                  Список грунтов
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    </header>
  );
}

