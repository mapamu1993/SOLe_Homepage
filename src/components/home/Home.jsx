import HeroCarousel from "./HeroCarousel";
import Newsletter from "./Newsletter";
import ContactForm from "./ContactForm";

const Home = () => {
  return (
    <main className="home-page">
      <section id="hero-about">
        <HeroCarousel />
        <div className="about-intro">
          <h2 className="text-3xl text-[#333d29] font-bold mb-4 ml-4">
            Sobre Nosotros
          </h2>
          <p className="text-lg ml-4 text-[#333d29]">
            Bienvenido/a a nuestro proyecto. Este texto es la introducción
            principal. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Est maiores labore, quibusdam porro fuga, unde illo nobis, fugiat
            velit officia doloremque sint culpa tempora dolore ad nam ab
            architecto placeat.
          </p>
        </div>
      </section>

      <section id="newsletter-section">
        <Newsletter />
      </section>

      <section id="contact-section">
        <ContactForm />
      </section>
    </main>
  );
};

export default Home;
