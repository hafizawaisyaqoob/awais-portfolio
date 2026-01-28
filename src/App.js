import React, { useEffect, useState } from "react";
import "./App.css"; 
import WhatsappButton from "./whatsappbtn";

function App() {

  useEffect(() => {
    // Navbar scroll effect
    const handleScroll = () => {
      const navbar = document.getElementById("navbar");
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const projectsData = [
  {
    badge: "SHOPIFY",
    image: "/image/akgalleria.jpg",
    category: "E-COMMERCE",
    title: "AK Galleria",
    description: "A specialized e-commerce platform for Men, Women & Kids Shopping.",
    link: "https://akgalleria.com"
  },
  {
    badge: "SHOPIFY",
    image: "/image/seran.webp",
    category: "E-COMMERCE",
    title: "Seran",
    description: "An e-commerce platform for Women Unstitched & Pret Clothing.",
    link: "https://seran.com.pk/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/daniel-smart.png",
    category: "E-COMMERCE",
    title: "Daniel Smart",
    description: "A professional e-commerce platform for Leather Motorcycle Gear Retailer & WholeSaler.",
    link: "https://danielsmartmfg.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/larroude.webp",
    category: "E-COMMERCE",
    title: "Larroude",
    description: "A professional e-commerce platform for Women's Shoes and More.",
    link: "https://larroude.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/hbcl.webp",
    category: "E-COMMERCE",
    title: "HBCL",
    description: "A professional e-commerce platform for Hair, Beauty, Makeup & Cosmetic Store.",
    link: "https://hairandbeautycorp.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/nutrivendwholesale.webp",
    category: "E-COMMERCE",
    title: "Nutrivend Wholesale",
    description: "A professional e-commerce platform for Energy Drinks & Supplements.",
    link: "https://nutrivendwholesale.co.uk/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/kultured-art.webp",
    category: "E-COMMERCE",
    title: "Kultured Art",
    description: "A professional e-commerce platform for Unique Cultural Wall Art & Prints.",
    link: "https://kulturedart.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/natalya-interiors.webp",
    category: "E-COMMERCE",
    title: "Natalya Interiors", 
    description: "A professional e-commerce platform for Antique & Vintage Rugs.",
    link: "https://natalyainteriors.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/nectarlife.webp",
    category: "E-COMMERCE",
    title: "Nectarlife",
    description: "A professional e-commerce platform for Handcrafted Vegan Bath & Body Products.",
    link: "https://nectarlife.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/nisuppliments.webp",
    category: "E-COMMERCE",
    title: "Ni Supplements",
    description: "A professional e-commerce platform for Nutrition & Supplements.",
    link: "https://nisupplements.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/tula.webp",
    category: "E-COMMERCE",
    title: "Tula",
    description: "A professional e-commerce platform for Booking of strengthen the body's muscles and enhance physical balance.",
    link: "https://tulastudios.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/raiment61.webp",
    category: "E-COMMERCE",
    title: "Raiment",
    description: "A professional e-commerce platform for Minimalist Fashion for Men & Women.",
    link: "https://raiment61.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/staccia.webp",
    category: "E-COMMERCE",
    title: "Stacci Athletics",
    description: "A professional e-commerce platform for Zippers & Leggings",
    link: "https://stacciathletics.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/briskshirts.webp",
    category: "E-COMMERCE",
    title: "Brisk Shirts",
    description: "A professional e-commerce platform for Custom Shirts, Jeans & More.",
    link: "https://www.briskshirts.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/one432.webp",
    category: "E-COMMERCE",
    title: "One432",
    description: "A professional e-commerce platform for Streetwear.",
    link: "https://www.one432.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/kooniskincare.webp",
    category: "E-COMMERCE",
    title: "Kooni Skin Care",
    description: "A professional e-commerce platform for Skin Care Products.",
    link: "https://kooniskincare.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/finleycrest.webp",
    category: "E-COMMERCE",
    title: "Finley Crest",
    description: "A professional e-commerce platform for Men's & Women's Fashion Wear.",
    link: "https://www.finleycrest.com/"
  },
  {
    badge: "SHOPIFY",
    image: "/image/shoplovelifeaccessories.webp",
    category: "E-COMMERCE",
    title: "Love Life Accessories",
    description: "A professional e-commerce platform for Necklaces, Earrings, Bracelets, Hair bows, Rings, and More.",
    link: "https://shoplovelifeaccessories.com/"
  }
];

const [showAll, setShowAll] = useState(false);

const visibleProjects = showAll ? projectsData : projectsData.slice(0, 6);


  return (
    <div>
      {/* Navigation */}
      <nav className="navbar" id="navbar">
        <div className="nav-container">
          <div className="logo">AWAIS YAQOOB</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="https://wa.me/+923204581536" target="_blank" rel="noopener noreferrer" className="nav-btn">LET'S TALK</a>
          <button className="mobile-menu-btn">☰</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-content">
            <h1>
              Hello, I'm <span className="gradient-text">AWAIS</span>,<br />
              a creative Shopify &<br />
              Frontend Developer.
            </h1>
            <p>
              I specialize in building responsive web applications and Shopify storefronts, 
              creating clean user interfaces, and crafting visually stunning digital experiences 
              with modern technologies.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary"
                   onClick={() => {
                  document.getElementById("contact").scrollIntoView({
                  behavior: "smooth"
                });
              }}
              >GET IN TOUCH</button>
                <button className="btn-secondary"
                  onClick={() => {
                  document.getElementById("projects").scrollIntoView({
                  behavior: "smooth"
                });
              }}
              >
    VIEW ALL WORKS →
  </button>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="/image/Abc1.jpg"
              alt="Profile"
            />
          </div>
        </div>
      </section>

      {/* Features Marquee */}
      <div className="marquee">
  <div className="marquee-content">
    {[
      "Performant", "Accessible", "Secure", "Interactive",
      "Scalable", "User Friendly", "Responsive", "Maintainable", "Semantic"
    ].map((item, i) => (
      <span className="marquee-item" key={i}>{item} ✦</span>
    ))}

    {/* Duplicate for infinite effect */}
    {[
      "Performant", "Accessible", "Secure", "Interactive",
      "Scalable", "User Friendly", "Responsive", "Maintainable", "Semantic"
    ].map((item, i) => (
      <span className="marquee-item" key={`dup-${i}`}>{item} ✦</span>
    ))}
  </div>
</div>


      {/* Experience Section */}
      <section className="experience-section" id="experience">
        <h2 className="experience-heading gradient-text">Experience</h2>
        <p className="experience-summary">
          I am a passionate Shopify Developer with <strong>5+ years of experience</strong> in creating high-quality, responsive, and user-friendly e-commerce solutions. My expertise spans Shopify store setup, theme customization, app integration, and frontend optimization.
        </p>
        <div className="experience-cards">
          <div className="experience-card">
            <h3>Shopify Store Development</h3>
            <p>Designed and developed multiple Shopify stores from scratch, delivering fully functional e-commerce websites with custom features.</p>
          </div>
          <div className="experience-card">
            <h3>Theme Customization</h3>
            <p>Customized Shopify themes using Liquid, CSS, and JavaScript to match brand identity and improve user experience.</p>
          </div>
          <div className="experience-card">
            <h3>App Integration & Optimization</h3>
            <p>Integrated various Shopify apps for payment gateways, SEO, analytics, and performance enhancement.</p>
          </div>
          <div className="experience-card">
            <h3>Frontend Performance</h3>
            <p>Optimized frontend code for faster load times, responsive design, and accessibility compliance.</p>
          </div>
        </div>
      </section>


      {/* Projects Section */}
      <section className="projects" id="projects">
  <h2 className="projects-heading gradient-text">Shopify Projects</h2>

  <div className="projects-grid">
    {visibleProjects.map((project, i) => (
      <div className="project-card" key={i}>
        <div className="project-image">
          <span className="project-badge">{project.badge}</span>
          <img src={project.image} alt={project.title} />
        </div>
        <div className="project-content">
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-btn">VIEW PROJECT</a>
        </div>
      </div>
    ))}
  </div>

  <div className="show-more">
    <button
      className="btn-primary"
      onClick={() => setShowAll(!showAll)}
    >
      {showAll ? "SHOW LESS" : "SHOW MORE"}
    </button>
  </div>
</section>


       {/* Contact Section */}
     <section className="contact-section" id="contact">
  <h2 className="contact-heading gradient-text">Contact Me</h2>

  <div className="contact-cards">

    <a className="contact-card" href="mailto:hawaisyaqoob@gmail.com">
      <h3>Email</h3>
      <p>hawaisyaqoob@gmail.com</p>
    </a>

    <a className="contact-card" href="https://wa.me/+923204581536">
      <h3>Whatsapp</h3>
      <p>+92 320 4581536</p>
    </a>

    <a 
      className="contact-card" 
      href="https://www.linkedin.com/in/awais-yaqoob-980758256/" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <h3>LinkedIn</h3>
      <p>Awais Yaqoob</p>
    </a>

  </div>
</section>


      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="gradient-text">AWAIS</h3>
            <p>© {new Date().getFullYear()} All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-social">
            <a href="https://www.linkedin.com/in/awais-yaqoob-980758256/" target="_blank" rel="noopener noreferrer" className="social-icon">in</a>
            <a href="mailto:hawaisyaqoob@gmail.com" className="social-icon">@</a>
            <a href="tel:+923204581536" className="social-icon">📞</a>
          </div>
        </div>
      </footer>
      <WhatsappButton />
    </div>
  );
}

export default App;
