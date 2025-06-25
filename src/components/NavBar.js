import { Container, Nav, Navbar, Button } from 'react-bootstrap';

function NavBar({ onLoginClick, onAboutClick, onHomeClick }) {
  return (
    <Navbar expand="lg" bg="dark" variant="dark">
      <Container>
        <Navbar.Brand onClick={onHomeClick} style={{ cursor: 'pointer' }}>
          My Gallery
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={onHomeClick}>Головна</Nav.Link>
            <Nav.Link onClick={onAboutClick}>Про сайт</Nav.Link>
          </Nav>
          <Button variant="outline-light" onClick={onLoginClick}>
            Увійти
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;


