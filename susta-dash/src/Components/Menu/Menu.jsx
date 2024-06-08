import React from "react";
import "./Menus.scss";
import { Link } from "react-router-dom";

//icons
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import { RiHome5Fill } from "react-icons/ri";
import { FaPlusSquare } from "react-icons/fa";

const Menu = () => {
    const [nav, setNav] = React.useState(false);
    const handleClick = () => {
        setNav(!nav)
    }

  return (
    <div className={nav ? "menu--component" : "menu--component--toggled"}>
      <IoIosArrowDropleftCircle className="home--icon" onClick={() => handleClick()}/>
      <div className="menu--list">
        <Link className="links">
          <RiHome5Fill className="icons"/> <span>Inicio</span>
        </Link>
        <Link className="links">
          <FaPlusSquare className="icons"/> <span>Informações Adicionais</span>
        </Link>
      </div>
    </div>
  );
};

export default Menu;
