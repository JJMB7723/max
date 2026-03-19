import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logoimg from '../../Images/ico.png'
import'./Header.css';
import { Link } from 'react-router-dom';
function Headerx(){
    return(
<header className='header'>
  <Navbar expand="lg">
      <Container>
        <Navbar.Brand href="#home">
            <img src={logoimg} alt="logo"/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={'/Home'}>Home</Nav.Link>
            <Nav.Link  as={Link} to={'/Service'}>Services</Nav.Link>
            <Nav.Link  as={Link} to={'/About'}>About</Nav.Link>
            <Nav.Link  as={Link} to={'/'}>Testimony</Nav.Link>
            <NavDropdown title="Pages" id="basic-nav-dropdown">
              <NavDropdown.Item  as={Link} to={'/'}>About us</NavDropdown.Item>
              <NavDropdown.Item  as={Link} to={'/'}>
              Contact Us
              </NavDropdown.Item>
              <NavDropdown.Item  as={Link} to={'/'}>Our Service</NavDropdown.Item>
              <NavDropdown.Divider />
            </NavDropdown>
               <Nav.Link  as={Link} to={'/About'}>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
 </Navbar>     
</header>   
    )
};

export default Headerx;