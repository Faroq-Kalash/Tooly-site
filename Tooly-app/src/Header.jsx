import { useState } from "react";
import Tooly from "./assets/Tooly.png";
import { Link } from "react-router-dom";
import { FiChevronDown, FiUser, FiUserCheck } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { useAuth } from "./AuthProvider";

function Header() {
  const [isOpen, setOpen] = useState(false);
  const { user } = useAuth();
  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <nav className="navbar">
        <button
          className={`hamBtn ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <Link to="/" className="logoLink">
          <img src={Tooly} className="logo" alt="Tooly logo"></img>
        </Link>

        <ul className="innerNav">
          <li>
            <Link to="/" className="navUnderline">
              Home
            </Link>
          </li>
          <li>
            <div className="bagDropdown">
              <span className="bagBtn">
                Bags <FiChevronDown className="arrowIcon" />
              </span>
              <ul className="bagMenu">
                <li className="bagLink">
                  <Link to="/boysBags">Boys</Link>
                </li>
                <li className="bagLink">
                  <Link to="/girlsBags">Girls</Link>
                </li>
                <li className="bagLink">
                  <Link to="/teenBags">Teens</Link>
                </li>
              </ul>
            </div>
          </li>
          <li>
            <div className="stDropdown">
              <span className="stBtn">
                Stationery <FiChevronDown className="arrowIcon" />
              </span>
              <ul className="stMenu">
                <li className="stLink">
                  <Link to="/pens&pncl">Pens & Penciles</Link>
                </li>
                <li className="stLink">
                  <Link to="/erasers">Erasers</Link>
                </li>
                <li className="stLink">
                  <Link to="/noteBooks">NoteBooks</Link>
                </li>
                <li className="stLink">
                  <Link to="/scissors">Scissors</Link>
                </li>
                <li className="stLink">
                  <Link to="/sharpners">Sharpners</Link>
                </li>
                <li className="stLink">
                  <Link to="/colors">Colors</Link>
                </li>
              </ul>
            </div>
          </li>
          <li>
            <div className="artDropdown">
              <span className="artBtn">
                Art Tools <FiChevronDown className="arrowIcon" />
              </span>
              <ul className="artMenu">
                <li className="artLink">
                  <Link to="/boysBags">Color Boards</Link>
                </li>
                <li className="artLink">
                  <Link to="/girlsBags">Slime & Clay</Link>
                </li>
                <li className="artLink">
                  <Link to="/teenBags">Canvas</Link>
                </li>
                <li className="artLink">
                  <Link to="/teenBags">Drawing & Coloring books</Link>
                </li>
              </ul>
            </div>
          </li>
          <li>
            <Link to="/toys" className="navUnderline">
              Toys
            </Link>
          </li>
          <li>
            <Link to="#about" className="navUnderline">
              About
            </Link>
          </li>
          <li>
            <Link to="#contact" className="navUnderline">
              Contact
            </Link>
          </li>
        </ul>
        <ul className="login_cart">
          <li>
            <Link to="/cart">
              <BsCart3 className="cartIcon" size={24} />
            </Link>
          </li>
          <li>
            {user ? (
              <Link to="/account">
                <FiUserCheck className="loggedinIcon" size={24} />
              </Link>
            ) : (
              <Link to="/login">
                <FiUser className="userIcon" size={24} />
              </Link>
            )}
          </li>
        </ul>
      </nav>

      <ul className={`hamMenu ${isOpen ? "open" : ""}`}>
        <li className="navlink">
          <Link to="/home">Home</Link>
        </li>
        <li className="navlink">Home</li>

        <li className="navlink">
          <Link to="/home">Home</Link>
        </li>
        <li className="navlink">
          <Link to="/home">Home</Link>
        </li>
      </ul>
    </>
  );
}
export default Header;
