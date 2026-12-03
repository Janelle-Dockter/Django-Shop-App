import { useState } from 'react';
import { Container, Nav, Navbar, NavDropdown, Form, Button, InputGroup, Row, Col } from 'react-bootstrap';
import './Header.css';
import HeaderCategories from './HeaderCategories';
import image from "../../../assets/images/artichoke.png";

export default function Header() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  return (
    <header>
      <Navbar expand="lg" className="bg-body-tertiary justify-content-between">
        <Container fluid className="px-10">
          <Navbar.Brand href="/home">
            <img
              alt="Artichoke Logo"
              src={image}
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            ARTichoke Crafts
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <HeaderCategories onLoadingChange={setIsLoaded} />
            {/*<Form inline>
              <Row>
                <Col xs="auto">
                  <Form.Control
                    type="text"
                    placeholder="Search"
                    className=" mr-sm-2"
                  />
                </Col>
                <Col xs="auto">
                  <Button type="submit">Submit</Button>
                </Col>
              </Row>
            </Form> 
            <Nav.Link href="/account">Account</Nav.Link>*/}
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}