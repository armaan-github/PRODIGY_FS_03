import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer>
      <Container>
        <Row>
          <Col className="text-center py-3">
            <Row>
              <Col md={4}>
                <h5>Quick Links</h5>
                <ul className="list-unstyled">
                  <li><a href="/">Home</a></li>
                  <li><a href="/cart">Cart</a></li>
                  <li><a href="/profile">My Account</a></li>
                </ul>
              </Col>
              <Col md={4}>
                <h5>Customer Service</h5>
                <ul className="list-unstyled">
                  <li><a href="/support">Contact Us</a></li>
                  <li><a href="/shipping">Shipping Policy</a></li>
                  <li><a href="/returns">Returns & Refunds</a></li>
                </ul>
              </Col>
              <Col md={4}>
                <h5>Follow Us</h5>
                <div className="social-icons">
                  <a href="#" className="me-3"><i className="fab fa-facebook fa-lg"></i></a>
                  <a href="#" className="me-3"><i className="fab fa-instagram fa-lg"></i></a>
                  <a href="#" className="me-3"><i className="fab fa-twitter fa-lg"></i></a>
                </div>
              </Col>
            </Row>
            <hr />
            <p>Copyright &copy; {new Date().getFullYear()} Local Store E-commerce</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
