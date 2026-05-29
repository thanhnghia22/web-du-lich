import "./TourSection.css";

const tours = [
  {
    id: 1,
    location: "Đà Nẵng",
    image: "/images/tours/tour-1.jpg",
    title: "3N2Đ Đà Nẵng - Bà Nà Hills - Hội An",
    rating: "9.2",
    reviews: 41,
    price: "3.990.000 VND",
  },
  {
    id: 2,
    location: "Phú Quốc",
    image: "/images/tours/tour-2.jpg",
    title: "4N3Đ Phú Quốc - VinWonders - Sunset Town",
    rating: "9.0",
    reviews: 43,
    price: "5.290.000 VND",
  },
  {
    id: 3,
    location: "Hạ Long",
    image: "/images/tours/tour-3.jpg",
    title: "2N1Đ Du thuyền Hạ Long cao cấp",
    rating: "8.8",
    reviews: 33,
    price: "2.850.000 VND",
  },
  {
    id: 4,
    location: "Đà Lạt",
    image: "/images/tours/tour-4.jpg",
    title: "3N2Đ Đà Lạt - Langbiang - Hồ Tuyền Lâm",
    rating: "9.6",
    reviews: 30,
    price: "3.450.000 VND",
  },
];

function TourSection() {
  return (
    <section className="tour-section">
      <div className="tour-container">
        <div className="tour-header">
          <h2>Khám phá các tour du lịch nổi bật</h2>
          <button className="tour-next">›</button>
        </div>

        <div className="tour-list">
          {tours.map((tour) => (
            <div className="tour-card" key={tour.id}>
              <div className="tour-image">
                <img src={tour.image} alt={tour.title} />

                <div className="tour-location">
                  <span>📍</span>
                  {tour.location}
                </div>
              </div>

              <div className="tour-content">
                <h3>{tour.title}</h3>

                <p className="tour-rating">
                  <span>{tour.rating}/10</span> · {tour.reviews} đánh giá
                </p>

                <p className="tour-price">{tour.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TourSection;