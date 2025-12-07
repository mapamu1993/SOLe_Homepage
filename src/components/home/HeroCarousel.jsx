const HeroCarousel = () => {
  return (
    <div className="w-full container mx-auto px-4 py-8">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#582f0e]/20 group">
        <div className="absolute inset-0 bg-gradient-to-t from-[#333d29]/80 to-transparent flex items-end justify-center pb-12 z-10">
          <h3 className="text-white text-3xl md:text-5xl font-bold tracking-tight drop-shadow-md opacity-90">
            Aqui va el eslogan
          </h3>
        </div>

        <img
          src="https://picsum.photos/1200/500?grayscale"
          alt="Slide 1"
          className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>
    </div>
  );
};

export default HeroCarousel;
