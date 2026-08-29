import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Contact() {
  useEffect(() => {
    document.title = "Contact | CodeCraft Solutions";
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setSuccessMessage("");
  }

  function validateForm() {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Full name must contain at least 3 characters.";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[0-9+\s()-]{8,20}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must contain at least 3 characters.";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage("");
      return;
    }

    setErrors({});

    setSuccessMessage(
      "Thank you! Your message has been submitted successfully."
    );

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  }

  return (
    <>
      <Header />

      <main>
        {/* CONTACT HERO */}
        <section className="contact-hero">
          <div className="container">
            <p className="section-label">GET IN TOUCH</p>

            <h1>
              Let's Start a
              <span> Conversation.</span>
            </h1>

            <p>
              Have a project in mind? Send us a message and our team will get
              back to you.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section section">
          <div className="container contact-grid">

            {/* CONTACT INFORMATION */}
            <div className="contact-info">
              <p className="section-label">CONTACT US</p>

              <h2>
                We'd love to
                <span> hear from you.</span>
              </h2>

              <p>
                Whether you have a question, need a quote or want to discuss a
                new project, feel free to contact us.
              </p>

              <div className="contact-details">
                <div className="contact-detail">
                  <div className="contact-icon">📧</div>

                  <div>
                    <h4>Email</h4>
                    <p>info@codecraft.com</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-icon">📞</div>

                  <div>
                    <h4>Phone</h4>
                    <p>+266 5900 0000</p>
                  </div>
                </div>

                <div className="contact-detail">
                  <div className="contact-icon">📍</div>

                  <div>
                    <h4>Location</h4>
                    <p>Maseru, Lesotho</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="contact-form-container">
              <form onSubmit={handleSubmit} noValidate>

                {/* FULL NAME */}
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={errors.fullName ? "input-error" : ""}
                  />

                  {errors.fullName && (
                    <p className="error-message">
                      ⚠ {errors.fullName}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "input-error" : ""}
                  />

                  {errors.email && (
                    <p className="error-message">
                      ⚠ {errors.email}
                    </p>
                  )}
                </div>

                {/* PHONE */}
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+266 5900 0000"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? "input-error" : ""}
                  />

                  {errors.phone && (
                    <p className="error-message">
                      ⚠ {errors.phone}
                    </p>
                  )}
                </div>

                {/* SUBJECT */}
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="What is your message about?"
                    value={formData.subject}
                    onChange={handleChange}
                    className={errors.subject ? "input-error" : ""}
                  />

                  {errors.subject && (
                    <p className="error-message">
                      ⚠ {errors.subject}
                    </p>
                  )}
                </div>

                {/* MESSAGE */}
                <div className="form-group">
                  <label htmlFor="message">Message</label>

                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    className={errors.message ? "input-error" : ""}
                  ></textarea>

                  {errors.message && (
                    <p className="error-message">
                      ⚠ {errors.message}
                    </p>
                  )}
                </div>

                {/* SUCCESS MESSAGE */}
                {successMessage && (
                  <div className="success-message">
                    ✓ {successMessage}
                  </div>
                )}

                <button type="submit" className="submit-button">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Contact;