import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const movies = [
  {
    name: "Romeo",
    image: "/images/movies/oromeo.png",
    duration: "2h10m",
    language: "Hindi",
    show: "2:00 PM - 4:10 PM",
  },
  {
    name: "Border 2",
    image: "/images/movies/border-1.jpeg",
    duration: "2h45m",
    language: "Hindi",
    show: "10:00 AM - 1:00 PM",
  },
  {
    name: "Border Reloaded",
    image: "/images/movies/border-4.jpeg",
    duration: "3h",
    language: "Hindi",
    show: "6:00 PM - 9:00 PM",
  },
  {
    name: "War Zone",
    image: "/images/movies/border-5.jpeg",
    duration: "2h20m",
    language: "Hindi",
    show: "11:00 AM - 1:20 PM",
  },
  {
    name: "Last Mission",
    image: "/images/movies/border-7.jpeg",
    duration: "2h30m",
    language: "Hindi",
    show: "3:00 PM - 5:30 PM",
  },
  {
    name: "Final Strike",
    image: "/images/movies/border-9.jpeg",
    duration: "2h50m",
    language: "Hindi",
    show: "8:00 PM - 10:50 PM",
  },
];

const today = new Date().toLocaleDateString("en-US", {
  weekday: "long",
});

export default function BannerSlider() {
  return (
    <div className="w-full h-[520px] relative">

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {movies.map((movie, i) => (
          <SwiperSlide key={i}>
            <div
              className="h-full bg-cover bg-center relative flex items-end"
              style={{ backgroundImage: `url(${movie.image})` }}
            >
              {/* DARK OVERLAY for text visibility */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* CONTENT bottom-left */}
              <div className="relative max-w-7xl mx-auto w-full px-6 pb-10 text-white">

                <h1 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow-lg">
                  {movie.name}
                </h1>

                <p className="text-sm md:text-base mb-3 opacity-95 drop-shadow">
                  {today} • {movie.show} • {movie.duration} • {movie.language}
                </p>

                <button
                  className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-semibold transition shadow-lg"
                  onClick={() =>
                    window.location.href = `/movie/${movie.name}`
                  }
                >
                  Book Now
                </button>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* pagination style */}
      <style jsx global>{`
        .swiper-pagination {
          bottom: 20px !important;
        }

        .swiper-pagination-bullet {
          width: 18px;
          height: 4px;
          border-radius: 2px;
          background: white;
          opacity: 0.5;
        }

        .swiper-pagination-bullet-active {
          background: #dc2626;
          opacity: 1;
        }
      `}</style>

    </div>
  );
}
