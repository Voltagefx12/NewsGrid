
import { Navbar, Container } from 'react-bootstrap';
import React, { useContext } from 'react';
import { ThemeContext } from 'styled-components';
import ThemeToggler from './ThemeToggler';

const NavBar = () => {
  const theme = useContext(ThemeContext);

  return (
    <Navbar
      variant={theme.bsPrimaryVariant}
      className="navbar-custom"
    >
      <Container className="d-flex justify-content-between align-items-center">

        <Navbar.Brand
          href="/"
          aria-label="NEWSGRID homepage"
          style={{
            fontSize: '25px',
            fontWeight: 900,
            letterSpacing: '-1.5px',
            color: '#ffffff',
            textDecoration: 'none',
            margin: 0,
          }}
        >
          NEWSGRID<span style={{ color: '#ed2634' }}>.</span>
        </Navbar.Brand>

        <ThemeToggler />

      </Container>
    </Navbar>
  );
};

export default NavBar;
