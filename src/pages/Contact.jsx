import React from 'react';
import './Contact.css';

// Placeholder image (replace with your actual image path)
import businessMeetingImg from '../pics/contact.jpg'; 

// You can use react-icons for real icons
// import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        
        {/* --- Top Title --- */}
        <div className="contact-header">
          <h1 className="contact-main-title">Get in Touch with us</h1>
          <p className="contact-subtitle">
            We're here to help you with the solar solutions, savings, and subsidies.
          </p>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="contact-content-grid">

          {/* Left Column (Form & FAQ) */}
          <div className="contact-left-column">
            
            {/* Enquiry Form */}
            <div className="enquiry-form-wrapper">
              <h2 className="enquiry-title">Enquire Now</h2>
              <form className="enquiry-form">
                <div className="form-row">
                  <input type="text" placeholder="Name" className="form-input" />
                  <input type="email" placeholder="E-mail" className="form-input" />
                </div>
                <div className="form-row">
                  <input type="tel" placeholder="Phone no." className="form-input" />
                  <input type="text" placeholder="Consumer No." className="form-input" />
                </div>
                <div className="form-row">
                  <textarea placeholder="Query" className="form-input query-box"></textarea>
                </div>
                <div className="form-row">
                  <button type="submit" className="btn-submit">Submit</button>
                </div>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="faq-section">
              <h2 className="faq-title">FAQ</h2>
              <div className="faq-item">
                <p className="faq-question">1.) What is the warranty on solar panels?</p>
                <p className="faq-answer">Ans: Most of our panels come with a 25-year performance warranty and a 10-12 year product warranty.</p>
              </div>
              <div className="faq-item">
                <p className="faq-question">2.) How much can I save on my electricity bill?</p>
                <p className="faq-answer">Ans: Depending on your system size and consumption, you can save up to 90% on your monthly bills.</p>
              </div>
            </div>

          </div>

          {/* Right Column (Image & Contact Info) */}
          <div className="contact-right-column">
            <div className="contact-info-wrapper">
              <div className="contact-image-wrapper">
                <img src={businessMeetingImg} alt="Business meeting" className="contact-image" />
              </div>

            </div>
                          <div className="contact-info-box">
                <h3 className="contact-info-title">Contact Info</h3>
                <ul className="contact-info-list">
                  <li>
                    {/* <FaMapMarkerAlt /> */}
                    <span>📍</span>
                    <p>Jeevandhara hsg. soc., near Amrita Vidyalaya, Yamuna Nagar, Nigdi, Pune-44</p>
                  </li>
                  <li>
                    {/* <FaPhone /> */}
                    <span>📞</span>
                    <p>+91 91194 77479</p>
                  </li>
                  <li>
                    {/* <FaEnvelope /> */}
                    <span>✉️</span>
                    <p>nationalsolars5@gmail.com </p>
                  </li>
                  <li>
                    {/* <FaClock /> */}
                    <span>🕒</span>
                    <p>Monday to Saturday 9.00 am to 6.00 pm</p>
                  </li>
                </ul>
              </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;