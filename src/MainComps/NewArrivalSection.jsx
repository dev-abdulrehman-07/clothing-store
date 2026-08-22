import { motion } from "framer-motion";
import asset8 from "../assets/asset8.jpeg";
import asset5 from "../assets/asset5.jpeg";
import image3 from "../assets/image3.png";
import image5 from "../assets/image5.png";
import image8 from "../assets/image8.png";
import image9 from "../assets/image9.png";

function NewArrivalCardComponent() {
  const cardData = [
    { image: asset8, name: "Formal Watch", price: "$100", category: "Accessories" },
    { image: image3, name: "Leather Jacket", price: "$100", category: "Clothes" },
    { image: image5, name: "Tee Shirt", price: "$29.99", category: "Clothes" },
    { image: asset5, name: "Smart Watch", price: "$100", category: "Accessories" },
    { image: image8, name: "Plain Shirt", price: "$100", category: "Clothes" },
    { image: image9, name: "Plain Pant", price: "$29.99", category: "Clothes" },
  ];

  return (
    <section className="min-h-screen w-full bg-[#141414] pt-16">
      {/* Heading Animation */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-white text-4xl font-semibold px-12 mb-10"
      >
        New Arrivals
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-12 pb-16">
        {cardData.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group perspective-[1500px]"
          >
            {/* CARD */}
            <div
              className="
                h-[70vh] flex flex-col gap-y-5
                rounded-2xl transition-transform duration-700
                group-hover:rotate-x-6 group-hover:-rotate-y-6
              "
            >
              {/* Image */}
              <div className="relative h-[90%] overflow-hidden rounded-2xl shadow-xl shadow-black/40">
                <img
                  src={v.image}
                  alt={v.name}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                {/* Hover Button */}
                <button
                  className="
                    absolute bottom-6 left-1/2 -translate-x-1/2
                    px-6 py-2 rounded-full
                    bg-white text-black font-medium
                    opacity-0 translate-y-6
                    group-hover:opacity-100 group-hover:translate-y-0
                    transition-all duration-500
                    hover:bg-black hover:text-white
                  "
                >
                  Add to Cart
                </button>
              </div>

              {/* Text */}
              <div className="text-white transition-all duration-500 group-hover:-translate-y-1">
                <div className="flex justify-between text-lg font-medium">
                  <h2>{v.name}</h2>
                  <span>{v.price}</span>
                </div>
                <p className="opacity-70 text-sm">{v.category}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default NewArrivalCardComponent;
