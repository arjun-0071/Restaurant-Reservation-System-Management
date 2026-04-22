import React, { useState } from "react";
import { data } from "../restApi.json";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  const closeMenu = () => setShow(false);

  return (
    <>
      <nav>
        <RouterLink className="logo" to="/" onClick={closeMenu}>
          ZEESH
        </RouterLink>
        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            {isHomePage ? (
              <>
                {data[0].navbarLinks.map((element) => (
                  <ScrollLink
                    to={element.link}
                    spy={true}
                    smooth={true}
                    duration={500}
                    key={element.id}
                    onClick={closeMenu}
                  >
                    {element.title}
                  </ScrollLink>
                ))}
                <RouterLink to="/menu" onClick={closeMenu}>
                  MENU
                </RouterLink>
                <RouterLink to="/admin" onClick={closeMenu}>
                  ADMIN
                </RouterLink>
              </>
            ) : (
              <>
                <RouterLink to="/" onClick={closeMenu}>
                  HOME
                </RouterLink>
                <RouterLink to="/menu" onClick={closeMenu}>
                  MENU
                </RouterLink>
                <RouterLink to="/admin" onClick={closeMenu}>
                  ADMIN
                </RouterLink>
              </>
            )}
          </div>
          <RouterLink className="menuBtn" to="/menu" onClick={closeMenu}>
            OUR MENU
          </RouterLink>
        </div>
        <div className="hamburger" onClick={() => setShow(!show)}>
          <GiHamburgerMenu />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
