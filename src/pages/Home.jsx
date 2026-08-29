import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    document.title = "Home | CodeCraft Solutions";
  }, []);

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <p className="hero-label">WELCOME TO CODECRAFT</p>

            <h1>
              We Build Digital
              <span> Experiences.</span>
            </h1>

            <p className="hero-description">
              CodeCraft Solutions creates modern, responsive and user-friendly
              digital solutions that help businesses grow and succeed online.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="primary-button">
                Get Started
              </Link>

              <a href="#services" className="secondary-button">
                Our Services
              </a>
            </div>
          </div>

          <div className="hero-card">
            <div className="code-window">
              <div className="window-header">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-blue">const</span> website ={" "}
                  <span className="code-green">"professional"</span>;
                </p>

                <p>
                  <span className="code-blue">const</span> design ={" "}
                  <span className="code-green">"responsive"</span>;
                </p>

                <p>
                  <span className="code-blue">const</span> future ={" "}
                  <span className="code-green">"digital"</span>;
                </p>

                <br />

                <p>
                  <span className="code-purple">buildWebsite</span>();
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section">
        <div className="container about-grid">
          <div className="about-image">
            <div className="about-box">
              <span>01</span>
              <h3>Innovation</h3>
              <p>Creating solutions for tomorrow.</p>
            </div>

            <div className="about-box second-box">
              <span>02</span>
              <h3>Quality</h3>
              <p>Focused on professional results.</p>
            </div>
          </div>

          <div className="about-text">
            <p className="section-label">ABOUT US</p>

            <h2>
              Technology that
              <span> moves you forward.</span>
            </h2>

            <p>
              CodeCraft Solutions is a digital technology company focused on
              developing modern websites and software solutions.
            </p>

            <p>
              We combine creative design, modern technologies and
              user-centered thinking to create digital experiences that are
              fast, accessible and responsive.
            </p>

            <div className="about-stats">
              <div>
                <strong>50+</strong>
                <span>Projects</span>
              </div>

              <div>
                <strong>30+</strong>
                <span>Clients</span>
              </div>

              <div>
                <strong>5+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services section" id="services">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">WHAT WE DO</p>

            <h2>
              Our Professional
              <span> Services</span>
            </h2>

            <p>
              We provide reliable digital solutions designed to help you
              establish a strong online presence.
            </p>
          </div>

          <div className="services-grid">
            <ServiceCard
              icon="💻"
              title="Web Development"
              description="We develop fast, responsive and professional websites that work across desktop, tablet and mobile devices."
            />

            <ServiceCard
              icon="🎨"
              title="UI/UX Design"
              description="We create attractive and intuitive user interfaces that provide visitors with a smooth and enjoyable experience."
            />

            <ServiceCard
              icon="📱"
              title="Digital Solutions"
              description="We develop modern digital solutions that help businesses improve productivity, communication and customer engagement."
            />
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta">
        <div className="container cta-content">
          <div>
            <p className="section-label">LET'S WORK TOGETHER</p>
            <h2>Ready to build something amazing?</h2>
          </div>

          <Link to="/contact" className="primary-button">
            Contact Us
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;