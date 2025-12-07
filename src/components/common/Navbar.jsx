import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#fdfcf8]/95 backdrop-blur-sm border-b border-[#c2c5aa]/30 shadow-sm shadow-[#a4ac86]/10 p-4 transition-all duration-300">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          {/* AQUI IRIA EL LOGO: */}
          <div className="w-10 h-10 bg-[#a4ac86] rounded-full flex items-center justify-center shadow-inner group-hover:bg-[#656d4a] transition-colors duration-300"></div>
          <span className="text-2xl font-bold text-[#333d29] tracking-wide group-hover:text-[#582f0e] transition-colors">
            SOL-e
          </span>
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link
            to="/kits"
            className="text-[#414833] font-medium hover:text-[#936639] transition-colors border-b-2 border-transparent hover:border-[#936639] pb-[2px]"
          >
            Nuestros Kits
          </Link>
          <Link
            to="/blog"
            className="text-[#414833] font-medium hover:text-[#936639] transition-colors border-b-2 border-transparent hover:border-[#936639] pb-[2px]"
          >
            Blog
          </Link>
          <Link
            to="/miembros"
            className="px-4 py-2 bg-[#7f4f24] text-white rounded-full font-medium hover:bg-[#582f0e] transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Área de Miembros
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
