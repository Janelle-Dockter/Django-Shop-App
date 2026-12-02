import React from 'react';
import { Container, Nav, Navbar, NavDropdown, Form, Button, InputGroup, Row, Col } from 'react-bootstrap';
import './Header.css';
import image from "../../../assets/images/artichoke.png";

export default function Header() {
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
            <Nav className="me-auto">
              <NavDropdown title="Shop" id="basic-nav-dropdown">
                <NavDropdown.Item href="/products">All Products</NavDropdown.Item>
                <NavDropdown.Item href="/products/sale">On Sale</NavDropdown.Item>
                <NavDropdown.Item href="/products/seasonal">Seasonal Items</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="/products/drinkware">Drinkware</NavDropdown.Item>
                <NavDropdown.Item href="/products/scent">Candles & Wax Melts</NavDropdown.Item>
                <NavDropdown.Item href="/products/clothing">Clothing</NavDropdown.Item>
                <NavDropdown.Item href="/products/decoration">Decoration & Trinkets</NavDropdown.Item>
                  <NavDropdown.Item href="/products/decoration/signs" className="subcategory">
                    Signs
                  </NavDropdown.Item>
                  <NavDropdown.Item href="/products/decoration/keychains" className="subcategory">
                    Keychains
                  </NavDropdown.Item>
                  <NavDropdown.Item href="/products/decoration/stickers" className="subcategory">
                    Stickers
                  </NavDropdown.Item>
                  <NavDropdown.Item href="/products/decoration/ornaments" className="subcategory">
                    Ornaments
                  </NavDropdown.Item>
              </NavDropdown>
              <NavDropdown title="Custom" id="basic-nav-dropdown">
                <NavDropdown.Item href="/custom">Create Your Own Custom Design</NavDropdown.Item>
                <NavDropdown.Item href="/contact/custom">Request a Custom Design</NavDropdown.Item>
              </NavDropdown>
              <NavDropdown title="Info" id="basic-nav-dropdown">
                <NavDropdown.Item href="/about">About Us</NavDropdown.Item>
                <NavDropdown.Item href="/faq">Frequently Asked Questions</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="/about/custom">Custom Order Policy</NavDropdown.Item>
                <NavDropdown.Item href="/about/shipping">Shipping Policy</NavDropdown.Item>
                <NavDropdown.Item href="/about/returns">Return Policy</NavDropdown.Item>
              </NavDropdown>
              <NavDropdown title="Contact" id="basic-nav-dropdown">
                <NavDropdown.Item href="/contact">Contact Us</NavDropdown.Item>
                <NavDropdown.Item href="/contact/custom">Request Custom Design</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="/faq">Frequently Asked Questions</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="/reviews">Reviews</Nav.Link>
              <Nav.Link href="https://www.etsy.com/shop/ARTichokeCrafts" target="_blank">Etsy</Nav.Link>
            </Nav>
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