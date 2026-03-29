import {FiSearch,FiHeart, FiShoppingBag,FiUser} from "react-icons/fi";
export default function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="brand-icon">✦</div>
        <div className="logo">LOGO</div>
        <div className="icons">
          <FiSearch />
          <FiHeart />
          <FiShoppingBag />
          <FiUser />
          <span className="lang">ENG ⌄</span>
        </div>
        </div>
      <nav className="nav">
        <span>SHOP</span>
        <span>SKILLS</span>
        <span>STORIES</span>
        <span>ABOUT</span>
        <span>CONTACT US</span>
      </nav>

    </header>
  );
}