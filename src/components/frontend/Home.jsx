import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

const Home = () => {
  return (
    <>
        <header>
            <div className='container'>
                <Navbar expand="lg">
                        <Navbar.Brand href="#home" className='logo'>
                            <span>UrbanEdge </span> <span className='second'>Construction</span></Navbar.Brand>
                        <Navbar.Toggle aria-controls="basic-navbar-nav" />
                        <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            <Nav.Link href="#home" className='nav-link'>Home</Nav.Link>
                            <Nav.Link href="#link" className='nav-link'>about us</Nav.Link>
                            <Nav.Link href="#link" className='nav-link'>services</Nav.Link>
                            <Nav.Link href="#link" className='nav-link'>our projects</Nav.Link>
                            <Nav.Link href="#link" className='nav-link'>blogs</Nav.Link>
                            <Nav.Link href="#link" className='nav-link'>contact us</Nav.Link>
                        </Nav>
                        </Navbar.Collapse>
                </Navbar>
            </div>
        </header>
        <main>
            <section className='section-1'>
                <div className='hero d-flex align-items-center'> {/* text to center of screen */}
                    <div className='container-fluid'> {/* text to center of screen */}
                        <div className='text-center'>
                            <span>Welcome to Amazing Construction</span>
                            <h1>Crafting dreams with <br/> precision and excellence</h1>
                            <p>From blueprint to punch list, all in one app.</p>
                            <button className='btn'>Contact now</button>
                            <button className='btn'>View projects</button>
                        </div>
                    </div>
                    
                    
                </div>
                
            </section>
        </main>
        <footer>
            
        </footer>
    </>
    
    
    
  )
}

export default Home
