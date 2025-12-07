const Footer = () => {
  return (
    <footer className="bg-[#333d29] text-[#c2c5aa] py-12 text-center mt-auto border-t-4 border-[#582f0e]">
      <div className="container mx-auto px-4">
        <h3 className="text-2xl font-bold text-[#b6ad90] mb-4">SOL-e</h3>
        <p className="mb-6 opacity-80 font-light tracking-wide">
          © 2025 SOL-e. Eslogan o algo tipo: "Conectando con tu esencia
          natural". Todos los derechos reservados.
        </p>

        <div className="flex justify-center gap-6 text-sm font-medium tracking-wider">
          <a
            href="#"
            className="hover:text-white transition-colors border-b border-transparent hover:border-[#b6ad90]"
          >
            Política de Privacidad
          </a>
          <span className="text-[#656d4a]">|</span>
          <a
            href="#"
            className="hover:text-white transition-colors border-b border-transparent hover:border-[#b6ad90]"
          >
            Términos y Condiciones
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
