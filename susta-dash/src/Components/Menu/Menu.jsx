import React from "react";
import "./Menus.scss";
import { Link } from "react-router-dom";

import { RiHome5Fill } from "react-icons/ri";
import { FaPlusSquare } from "react-icons/fa";

const Menu = () => {
  const [nav, setNav] = React.useState(false);
  const handleClick = () => {
    setNav(!nav);
  };

  return (
    <div className={nav ? "menu--component" : "menu--component--toggled"}>
      <i
        className={`home--icon bi ${
          nav ? "bi-arrow-left-circle-fill" : "bi-arrow-right-circle-fill"
        }`}
        onClick={() => handleClick()}
      ></i>
      <div className="menu--list">
        <Link className="links" to={"/"}>
          <RiHome5Fill className="icons" /> <span>Inicio</span>
        </Link>
        <Link className="links" to={"/dicas"}>
          <FaPlusSquare className="icons" /> <span>Dicas</span>
        </Link>
      </div>
    </div>
  );
};

export default Menu;
