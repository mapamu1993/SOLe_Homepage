const Newsletter = () => {
  return (
    <div className="bg-[#a4ac86] py-16 px-4 my-10 rounded-none md:rounded-3xl container mx-auto relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-[#c2c5aa] rounded-full opacity-30 blur-2xl"></div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h3 className="text-3xl font-bold text-[#333d29] mb-3">
          Únete a nuestra comunidad
        </h3>
        <p className="text-[#333d29]/80 mb-8 text-lg">
          Recibe inspiración, noticias y consejos blablablablabla directamente
          en tu email.
        </p>

        <form className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Tu correo electrónico"
            required
            className="bg-[#c2c5aa] flex-1 px-5 py-3 rounded-full border-[#582f0e] focus:ring-2 focus:ring-[#582f0e] outline-none text-[#582f0e] placeholder-[#656d4a]"
          />
          <button
            type="submit"
            className="bg-[#582f0e] text-[#fdfcf8] px-8 py-3 rounded-full font-bold hover:bg-[#333d29] transition-colors shadow-lg"
          >
            Suscribirse
          </button>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
