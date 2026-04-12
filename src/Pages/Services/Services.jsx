import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaMountain, FaHotel, FaUsers, FaCompass, FaShieldAlt, FaMapMarkedAlt } from "react-icons/fa"

function Services() {
  const services = [
    {
      img: "https://lp-cms-production.imgix.net/2025-05/shutterstock667066843-crop.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop",
      icon: <FaMountain />,
      title: "Trekking Adventures",
      desc: "Experience breathtaking Himalayan trails with our expert-guided treks across Nepal.",
      link: "/services/trek/trekking",
    },
    {
      img: "https://media-cdn.tripadvisor.com/media/photo-s/2e/0d/08/04/caption.jpg",
      icon: <FaHotel />,
      title: "Hotel & Transport Booking",
      desc: "We take care of your accommodation and travel with flexible booking options.",
      link: null,
    },
    {
      img: "https://media.guruwalk.com/enzur0xu90wvwn5ytwgfps197mwo",
      icon: <FaUsers />,
      title: "Group Trip Organizer",
      desc: "Join fun travel groups or create your own for shared adventures and new friendships.",
      link: "/services/group/grouptrip",
    },
    {
      img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
      icon: <FaCompass />,
      title: "Custom Tour Planning",
      desc: "Tell us your dream destination and we'll craft a personalized itinerary just for you.",
      link: "/services/custom",
    },
    {
      img: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=600&q=80",
      icon: <FaShieldAlt />,
      title: "Travel Insurance",
      desc: "Trek with peace of mind. We offer comprehensive travel and medical insurance coverage.",
      link: "/services/insurance",
    },
    {
      img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80",
      icon: <FaMapMarkedAlt />,
      title: "GPS Trail Tracking",
      desc: "Stay safe on every trail with real-time GPS tracking and offline map support.",
      link: "/services/tracking",
    },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .services-section {
          background: #080b15;
          padding: 5rem 0;
          font-family: 'Outfit', sans-serif;
        }

        .services-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .services-header span {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          display: block;
          margin-bottom: 0.6rem;
        }

        .services-header h2 {
          font-size: 2.2rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0;
        }

        .services-header p {
          color: rgba(180,200,230,0.55);
          font-size: 0.95rem;
          margin-top: 0.75rem;
          font-weight: 300;
        }

        .services-grid {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .service-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-6px);
          border-color: rgba(99,179,237,0.3);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }

        .service-card-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          display: block;
        }

        .service-card-body {
          padding: 1.4rem;
        }

        .service-icon {
          width: 38px;
          height: 38px;
          background: rgba(99,179,237,0.1);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #63b3ed;
          font-size: 1rem;
          margin-bottom: 0.9rem;
        }

        .service-card h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0 0 0.5rem;
        }

        .service-card p {
          font-size: 0.83rem;
          color: rgba(180,200,230,0.55);
          line-height: 1.65;
          font-weight: 300;
          margin: 0 0 1.1rem;
        }

        .service-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: #63b3ed;
          text-decoration: none;
          transition: gap 0.2s ease, color 0.2s ease;
        }

        .service-btn:hover {
          gap: 0.7rem;
          color: #90cdf4;
        }

        @media (max-width: 900px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .services-grid { grid-template-columns: 1fr; }
          .services-header h2 { font-size: 1.7rem; }
        }
      `}</style>

      <section className="services-section">
        <div className="services-header">
          <span>What We Offer</span>
          <h2>Our Services</h2>
          <p>Everything you need for a safe and unforgettable trekking experience.</p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <img className="service-card-img" src={s.img} alt={s.title} />
              <div className="service-card-body">
                <div className="service-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                {s.link && (
                  <Link to={s.link} className="service-btn">
                    View More <FaArrowRight />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Services