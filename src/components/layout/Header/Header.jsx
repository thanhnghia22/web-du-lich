import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const languages = [
  { code: "vi", label: "Tiếng Việt", flag: "/images/flags/VN.jpg" },
  { code: "en", label: "English", flag: "/images/flags/EN.jpg" },
];

const menuText = {
  vi: {
    home: "Trang chủ",
    destinations: "Địa điểm du lịch",
    about: "Giới thiệu",
    contact: "Liên hệ",
    login: "Đăng nhập",
  },

  en: {
    home: "Home",
    destinations: "Destinations",
    about: "About",
    contact: "Contact",
    login: "Login",
  },
};

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("vi");
  const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  const text = menuText[language];
  const selectedLanguage = languages.find((item) => item.code === language);

  const navItems = [
    { name: text.home, path: "/" },
    { name: text.destinations, path: "/destinations" },
    { name: text.about, path: "/about" },
    { name: text.contact, path: "/contact" },
  ];

  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  return (
   <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        <NavLink to="/" className="logo" onClick={handleCloseMenu}>
          TravelVista
        </NavLink>

        <nav className={`navbar ${isOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleCloseMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-box">
            <img
              src={selectedLanguage.flag}
              alt={selectedLanguage.label}
              className="language-flag"
            />

            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <button className="btn-login">{text.login}</button>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Mở menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Header;