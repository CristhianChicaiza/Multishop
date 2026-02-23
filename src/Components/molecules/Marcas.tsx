import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import { Pagination, Autoplay } from "swiper/modules";
import gucci from "../../Assets/gucci.png";
import lacoste from "../../Assets/lacoste.png";
import nautica from "../../Assets/nautica.png";
import tommy from "../../Assets/tommy.png";
import zara from "../../Assets/zara.png";
export default function BrandSlider() {
  return (
    <div style={{ width: "100%", padding: "40px 0" }}>
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={5}
        loop={true}
        autoplay={{ delay: 2500 }}
        pagination={{ clickable: true }}
        spaceBetween={50}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 20 },
          640: { slidesPerView: 3, spaceBetween: 30 },
          1024: { slidesPerView: 5, spaceBetween: 50 },
        }}
      >
        <SwiperSlide><img src={gucci} className="w-40 h-auto object-contain" /></SwiperSlide>
        <SwiperSlide><img src={lacoste} className="w-40 h-auto object-contain" /></SwiperSlide>
        <SwiperSlide><img src={zara} className="w-40 h-auto object-contain" /></SwiperSlide>
        <SwiperSlide><img src={tommy} className="w-40 h-auto object-contain" /></SwiperSlide>
        <SwiperSlide><img src={nautica} className="w-40 h-auto object-contain" /></SwiperSlide>
      </Swiper>
    </div>
  );
}
