import { useRef } from "react";
import "./HotelSection.css";


const hotels = [
  {
    id: 1,
    location: "Phú Quốc",
    image: "/images/hotels/hotel-1.jpg",
    title: "Resort Phú Quốc view biển cao cấp",
    rating: "9.4",
    reviews: 52,
    price: "2.500.000 VND",
  },
  {
    id: 2,
    location: "Đà Nẵng",
    image: "/images/hotels/hotel-2.jpg",
    title: "Khách sạn Đà Nẵng gần biển Mỹ Khê",
    rating: "9.1",
    reviews: 38,
    price: "1.250.000 VND",
  },
  {
    id: 3,
    location: "Đà Lạt",
    image: "/images/hotels/hotel-3.jpg",
    title: "Homestay Đà Lạt view đồi thông",
    rating: "8.9",
    reviews: 29,
    price: "850.000 VND",
  },
  {
    id: 4,
    location: "Hạ Long",
    image: "/images/hotels/hotel-4.jpg",
    title: "Khách sạn Hạ Long gần bến du thuyền",
    rating: "9.3",
    reviews: 45,
    price: "1.800.000 VND",
  },
  {
    id: 5,
    location: "Hạ Long",
    image: "/images/hotels/hotel-4.jpg",
    title: "Khách sạn Hạ Long gần bến du thuyền",
    rating: "9.3",
    reviews: 45,
    price: "1.800.000 VND",
  },
  {
    id: 6,
    location: "Hạ Long",
    image: "/images/hotels/hotel-4.jpg",
    title: "Khách sạn Hạ Long gần bến du thuyền",
    rating: "9.3",
    reviews: 45,
    price: "1.800.000 VND",
  },
  {
    id: 7,
    location: "Hạ Long",
    image: "/images/hotels/hotel-4.jpg",
    title: "Khách sạn Hạ Long gần bến du thuyền",
    rating: "9.3",
    reviews: 45,
    price: "1.800.000 VND",
  },
];

function HotelSection() {
   const hotelListRef = useRef(null);

const handleNext = () => {
  hotelListRef.current.scrollBy({
    left: 320,
    behavior: "smooth",
  });
};
  return (
    <section className="hotel-section">
      <div className="hotel-container">
        <div className="hotel-header">
          <h2>Khách sạn được yêu thích</h2>
         <button className="hotel-next" onClick={handleNext}>
  ›
</button>
        </div>

        <div className="hotel-list" ref={hotelListRef}>
          {hotels.map((hotel) => (
            <div className="hotel-card" key={hotel.id}>
              <div className="hotel-image">
                <img src={hotel.image} alt={hotel.title} />

                <div className="hotel-location">
                  <span>📍</span>
                  {hotel.location}
                </div>
              </div>

              <div className="hotel-content">
                <h3>{hotel.title}</h3>

                <p className="hotel-rating">
                  <span>{hotel.rating}/10</span> · {hotel.reviews} đánh giá
                </p>

                <p className="hotel-price">{hotel.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HotelSection;