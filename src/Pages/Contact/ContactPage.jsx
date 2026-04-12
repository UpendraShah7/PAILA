import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaPhone, FaClock, FaStar } from "react-icons/fa";

const customerReviews = [
  {
    id: 1,
    name: "Anita Sharma",
    review: "Pailaa gave me peace of mind during my trek. Being able to track my son live and get updates was amazing!",
    img: "https://tse4.mm.bing.net/th/id/OIP.DBRb-E_5Lt9e0yrxU6N1VwHaJ4?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 2,
    name: "Ramesh Gurung",
    review: "As a trek administrator, Pailaa makes managing groups so much easier and safer. Highly recommend!",
    img: "https://www.shutterstock.com/shutterstock/photos/2195935167/display_1500/stock-photo-india-a-pahadi-boy-wearing-himachali-cap-2195935167.jpg",
  },
  {
    id: 3,
    name: "Sita Rai",
    review: "The real-time tracking and alerts helped me keep my family informed. Great software and support team.",
    img: "https://i.pravatar.cc/100?img=35",
  },
];

const admins = [
  { id: 1, name: "Sanjit Poudel", role: "CEO", img: "https://i.pravatar.cc/100?img=50" },
  { id: 2, name: "Kushal Ranabhat", role: "Admin", img: "https://media.licdn.com/dms/image/v2/D4E03AQHTFRqgsTK4TA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1705132927559?e=1759363200&v=beta&t=rKA8gxPPRrWsnY-izoAHpSh_Hl-IF-5BGdNKrTV31o8" },
];

const ContactPage = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .contact-page {
          background: #080b15;
          min-height: 100vh;
          font-family: 'Outfit', sans-serif;
          padding: 5rem 0;
        }

        .contact-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Section label + title */
        .section-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          display: block;
          margin-bottom: 0.5rem;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 1rem;
        }

        /* About + Contact grid */
        .contact-top {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 2rem;
          margin-bottom: 5rem;
        }

        .about-card, .reach-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 2rem;
        }

        .about-card p {
          color: rgba(180,200,230,0.6);
          font-size: 0.9rem;
          line-height: 1.8;
          font-weight: 300;
          margin-bottom: 0.9rem;
        }

        .about-card p:last-child { margin-bottom: 0; }
        .about-card strong { color: #e2e8f0; font-weight: 600; }
        .about-card u { color: #63b3ed; text-decoration: none; border-bottom: 1px solid rgba(99,179,237,0.4); }

        .reach-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .reach-icon {
          width: 36px;
          height: 36px;
          background: rgba(99,179,237,0.1);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #63b3ed;
          font-size: 0.85rem;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .reach-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(99,179,237,0.7);
          margin-bottom: 0.2rem;
        }

        .reach-value {
          font-size: 0.88rem;
          color: rgba(180,200,230,0.7);
          font-weight: 300;
          text-decoration: none;
        }

        .reach-value:hover { color: #63b3ed; }

        /* Reviews */
        .reviews-section { margin-bottom: 5rem; }

        .reviews-header { margin-bottom: 2rem; }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .review-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 1.5rem;
          transition: border-color 0.3s, transform 0.3s;
        }

        .review-card:hover {
          border-color: rgba(99,179,237,0.3);
          transform: translateY(-4px);
        }

        .review-stars {
          display: flex;
          gap: 2px;
          color: #63b3ed;
          font-size: 0.75rem;
          margin-bottom: 0.9rem;
        }

        .review-text {
          font-size: 0.875rem;
          color: rgba(180,200,230,0.6);
          line-height: 1.7;
          font-weight: 300;
          font-style: italic;
          margin-bottom: 1.2rem;
        }

        .review-author {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .review-author img {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(99,179,237,0.2);
        }

        .review-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: #e2e8f0;
        }

        /* Admins */
        .admins-section { margin-bottom: 4rem; }

        .admins-grid {
          display: flex;
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .admin-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 2rem 2.5rem;
          display: flex;
          align-items: center;
          gap: 1.2rem;
          transition: border-color 0.3s;
        }

        .admin-card:hover { border-color: rgba(99,179,237,0.3); }

        .admin-card img {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(99,179,237,0.25);
        }

        .admin-role {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #63b3ed;
          margin-bottom: 0.2rem;
        }

        .admin-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: #e2e8f0;
        }

        /* More info */
        .more-info {
          background: rgba(99,179,237,0.05);
          border: 1px solid rgba(99,179,237,0.12);
          border-radius: 14px;
          padding: 1.8rem 2rem;
        }

        .more-info p {
          font-size: 0.88rem;
          color: rgba(180,200,230,0.6);
          line-height: 1.7;
          font-weight: 300;
          margin: 0 0 0.6rem;
        }

        .more-info p:last-child { margin: 0; }

        .more-info a {
          color: #63b3ed;
          text-decoration: none;
          font-weight: 500;
        }

        .more-info a:hover { color: #90cdf4; }

        @media (max-width: 900px) {
          .contact-top { grid-template-columns: 1fr; }
          .reviews-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .reviews-grid { grid-template-columns: 1fr; }
          .admins-grid { flex-direction: column; }
        }
      `}</style>

      <div className="contact-page">
        <div className="contact-inner">

          {/* About + Reach */}
          <div className="contact-top">
            <div className="about-card">
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">About Paaila</h2>
              <p><strong>Paaila</strong> is a modern tour and trek guiding software built for safe, smart, and unforgettable journeys across Nepal.</p>
              <p>With integrated <u>real-time tracking</u> and <u>emergency response features</u>, Paaila empowers travelers and guides to stay connected, informed, and secure throughout their adventures.</p>
              <p>Whether you're hiking the trails of Everest, exploring Annapurna, or discovering cultural gems like Bhaktapur and Lumbini, Paaila ensures your experience is adventurous — and safe.</p>
              <p>Built by trekkers, for trekkers — <strong>Paaila</strong> walks with you, every step of the way.</p>
            </div>

            <div className="reach-card">
              <span className="section-label">Support</span>
              <h2 className="section-title">Reach Us</h2>

              <div className="reach-item">
                <div className="reach-icon"><FaEnvelope /></div>
                <div>
                  <p className="reach-label">Email</p>
                  <a href="mailto:support@pailaa.com" className="reach-value">support@pailaa.com</a>
                </div>
              </div>

              <div className="reach-item">
                <div className="reach-icon"><FaPhone /></div>
                <div>
                  <p className="reach-label">Phone</p>
                  <a href="tel:+977-9856258892" className="reach-value">+977-9856258892</a>
                </div>
              </div>

              <div className="reach-item">
                <div className="reach-icon"><FaClock /></div>
                <div>
                  <p className="reach-label">Office Hours</p>
                  <span className="reach-value">Sun – Fri, 9 AM – 6 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="reviews-section">
            <div className="reviews-header">
              <span className="section-label">Testimonials</span>
              <h2 className="section-title">What Our Customers Say</h2>
            </div>
            <div className="reviews-grid">
              {customerReviews.map(({ id, name, review, img }) => (
                <div key={id} className="review-card">
                  <div className="review-stars">
                    {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                  </div>
                  <p className="review-text">"{review}"</p>
                  <div className="review-author">
                    <img src={img} alt={name} />
                    <span className="review-name">{name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admins */}
          <div className="admins-section">
            <span className="section-label">The Team</span>
            <h2 className="section-title">Our Administrators</h2>
            <div className="admins-grid">
              {admins.map(({ id, name, role, img }) => (
                <div key={id} className="admin-card">
                  <img src={img} alt={name} />
                  <div>
                    <p className="admin-role">{role}</p>
                    <p className="admin-name">{name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* More Info */}
          <div className="more-info">
            <p>If you're a trekker or guardian, use our <Link to="/login">Login Page</Link> to sign in and manage your details.</p>
            <p>Trek administrators can contact our support team for onboarding help, integration questions, or custom feature requests.</p>
          </div>

        </div>
      </div>
    </>
  );
};

export default ContactPage;