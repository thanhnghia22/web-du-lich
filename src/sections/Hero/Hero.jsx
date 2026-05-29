import Header from "../../components/layout/Header/Header.jsx";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <Header />

      <div className="hero-content">
        <p className="hero-subtitle">Khám phá thế giới cùng TravelVista</p>

        <h1 className="hero-title">
          Hành trình tuyệt vời bắt đầu từ một cú nhấp chuột
        </h1>

        <p className="hero-desc">
          Tìm kiếm điểm đến, lên kế hoạch du lịch và tận hưởng chuyến đi mơ ước
          của bạn một cách dễ dàng.
        </p>

        <div className="hero-buttons">
          <button className="hero-btn primary">Khám phá ngay</button>
          <button className="hero-btn secondary">Xem địa điểm</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;