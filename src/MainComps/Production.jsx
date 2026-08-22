function ProductionSection() {
  return (
    <section className="relative py-28 bg-black overflow-hidden border rounded-b-[50px]">
      
      {/* background glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-125 h-125 bg-white rounded-full blur-3xl animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="animate-slideUp">
          <span className="text-[#a09896] uppercase tracking-widest text-sm font-semibold">
            Our Production
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
            Premium Clothing <br /> Manufacturing Excellence
          </h2>

          <p className="text-gray-400 text-lg mb-8 max-w-xl">
            We specialize in high-quality clothing production using modern machinery,
            skilled craftsmanship, and strict quality control to deliver premium garments
            for global brands.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl hover:scale-105 transition">
              <h4 className="text-white font-semibold text-xl">500K+</h4>
              <p className="text-gray-400 text-sm">Pieces Produced</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl hover:scale-105 transition">
              <h4 className="text-white font-semibold text-xl">100%</h4>
              <p className="text-gray-400 text-sm">Quality Checked</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl hover:scale-105 transition">
              <h4 className="text-white font-semibold text-xl">20+</h4>
              <p className="text-gray-400 text-sm">Export Countries</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl hover:scale-105 transition">
              <h4 className="text-white font-semibold text-xl">15+</h4>
              <p className="text-gray-400 text-sm">Years Experience</p>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}

export default ProductionSection;
