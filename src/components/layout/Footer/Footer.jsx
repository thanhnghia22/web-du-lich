import { NavLink } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h2 className="footer-logo">TravelVista</h2>
          <p className="footer-desc">
            Khám phá những điểm đến tuyệt đẹp, đặt lịch trình dễ dàng và tận
            hưởng hành trình du lịch trọn vẹn.
          </p>
        </div>

        <div className="footer-column">
          <h3>Liên kết</h3>
          <NavLink to="/">Trang chủ</NavLink>
          <NavLink to="/destinations">Địa điểm du lịch</NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
          <NavLink to="/contact">Liên hệ</NavLink>
        </div>

        <div className="footer-column">
          <h3>Dịch vụ</h3>
          <a href="#">Khách sạn</a>
          <a href="#">Vé máy bay</a>
          <a href="#">Thuê xe</a>
          <a href="#">Tour du lịch</a>
        </div>

        <div className="footer-column">
          <h3>Liên hệ</h3>
          <p>Điện thoại: 0123 456 789</p>
          <p>Email: travelvista@gmail.com</p>
          <p>Địa chỉ: Việt Nam</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 TravelVista. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;