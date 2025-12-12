import React from 'react';
import ContactForm from '../components/ContactForm';
import '../../styles/Contacts.css';

const Contacts = () => {
  return (
    <section className="contacts-section" id="contacts">
      <div className="container">
        <h2 className="section-title" data-aos="fade-down">Get in Touch</h2>
        <div className="contact-content">
          <div className="contact-info" data-aos="fade-right">
            <h3>Contact Details</h3>
            <p>Feel free to reach out to me through any of the following channels:</p>
            <ul className="contact-list">
              <li><i className="fas fa-phone-alt"></i> Phone: <a href="tel:0709149614">+380507343454</a></li>
              <li><i className="fab fa-telegram-plane"></i> Telegram: <a href="https://t.me/maral_study" target="_blank" rel="noopener noreferrer">@maral_study</a></li>
              <li><i className="fab fa-instagram"></i> Instagram: <a href="https://instagram.com/maralstudy" target="_blank" rel="noopener noreferrer">maralstudy</a></li>
              <li><i className="fas fa-envelope"></i> Email: <a href="mailto:your.killedmiami@gmail.com">your.email@example.com</a></li>
            </ul>
          </div>
          <div className="contact-form-wrapper" data-aos="fade-left">
            <h3>Send Me a Message</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;

