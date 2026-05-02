import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Cart3 } from 'react-bootstrap-icons';

const MyNav = () => {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand href="/" className="d-flex align-items-center fw-bold fs-3">
          <span style={{ color: '#0d6efd', fontSize: '2rem' }}>🛒</span>
          <span className="ms-2">STORE</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center gap-4">
            <Nav.Link href="/" className="fw-medium">Home</Nav.Link>
            <Nav.Link href="/shop" className="fw-medium">Shop</Nav.Link>
            <Nav.Link href="/cart" className="position-relative d-flex align-items-center gap-1">
              <Cart3 size={24} />
              <span>Cart</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNav;