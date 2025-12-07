import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos a enviar:", formData);
    alert("todo ok, formulario listo");
  };

  return (
    <div className="w-full max-w-lg mx-auto mb-10 bg-white p-8 rounded-2xl shadow-xl shadow-[#a4ac86]/20 border border-[#c2c5aa]/50">
      <h3 className="text-3xl font-bold text-[#333d29] mb-2 text-center">
        Contáctanos
      </h3>
      <p className="text-[#656d4a] text-center mb-8">
        Estamos aquí para escucharte.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[#414833] font-medium mb-1">
            Nombre
          </label>
          <input
            type="text"
            name="name"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-[#fdfbf7] border border-[#c2c5aa] focus:border-[#7f4f24] focus:ring-1 focus:ring-[#7f4f24] outline-none transition-all text-[#333d29]"
            placeholder="Tu nombre completo"
          />
        </div>
        <div>
          <label className="block text-[#414833] font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg bg-[#fdfbf7] border border-[#c2c5aa] focus:border-[#7f4f24] focus:ring-1 focus:ring-[#7f4f24] outline-none transition-all text-[#333d29]"
            placeholder="tucorreo@ejemplo.com"
          />
        </div>
        <div>
          <label className="block text-[#414833] font-medium mb-1">
            Mensaje
          </label>
          <textarea
            name="message"
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-3 rounded-lg bg-[#fdfbf7] border border-[#c2c5aa] focus:border-[#7f4f24] focus:ring-1 focus:ring-[#7f4f24] outline-none transition-all text-[#333d29] resize-none"
            placeholder="¿En qué podemos ayudarte?"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-[#7f4f24] text-white font-bold py-3 rounded-lg hover:bg-[#582f0e] transition-colors shadow-md hover:shadow-lg transform active:scale-95 duration-200"
        >
          Enviar Mensaje
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
