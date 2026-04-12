import React, { useState } from "react";
import { Link } from "react-router-dom";

const treks = [
  {
    img: "https://tse2.mm.bing.net/th/id/OIP.yedMRQD_xx_5E-c_6luA4AHaFj?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Everest Base Camp",
    desc: "The most iconic trek in Nepal, EBC takes you to the base of the world's tallest peak. Pass through Sherpa villages, ancient monasteries, and stunning glacial landscapes.",
  },
  {
    img: "https://tse2.mm.bing.net/th/id/OIP.arkNQJ8nJ9NyRoikQthfwgHaE8?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Annapurna Circuit",
    desc: "A classic trek circling the Annapurna Massif with dramatic changes in climate, culture, and scenery — including the Thorong La Pass at 5,416 meters.",
  },
  {
    img: "https://th.bing.com/th/id/R.9dc65156bd1fc4e505f08bbe5399c4b2?rik=ucbvgUJJHCXnmw&pid=ImgRaw&r=0",
    title: "Annapurna Base Camp",
    desc: "A shorter alternative offering close-up views of Annapurna I and Machapuchare. Moderately challenging with incredible views and cultural richness.",
  },
  {
    img: "https://cdn.stunningnepal.com/wp-content/uploads/2019/02/Langtang-Valley-Trekking.jpeg",
    title: "Langtang Valley",
    desc: 'Called "the valley of glaciers," this trek near Kathmandu offers serene landscapes, Tamang heritage villages, and spectacular Himalayan views.',
  },
  {
    img: "https://tse1.mm.bing.net/th/id/OIP.qdkkMG0lEzXVXvCsiR0OlgHaE-?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Manaslu Circuit",
    desc: "A less-crowded but challenging trek around the world's 8th highest mountain, crossing the Larkya La Pass through remote mountain communities.",
  },
  {
    img: "https://tse3.mm.bing.net/th/id/OIP.KAACqwusqExWa6SHcjqjGAHaFj?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Ghorepani Poon Hill",
    desc: "Ideal for beginners, this short trek offers the best sunrise views over the Annapurna and Dhaulagiri ranges from Poon Hill.",
  },
  {
    img: "https://th.bing.com/th/id/R.3b410875ceeabc321b01fc576e160aa7?rik=Wzb118ULPcfDZg&pid=ImgRaw&r=0",
    title: "Upper Mustang",
    desc: "A unique trek through arid landscapes and Tibetan-influenced culture of the restricted Mustang region. The walled city of Lo Manthang is a highlight.",
  },
  {
    img: "https://tse3.mm.bing.net/th/id/OIP.oVnXJIgtH8XaNxdqDxMYpgHaE8?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Kanchenjunga Base Camp",
    desc: "For seasoned trekkers, this remote trail in eastern Nepal offers pristine beauty and takes you to the base of the world's third-highest mountain.",
  },
]

const Home = () => {
  const [showExplore, setShowExplore] = useState(false)

  const handleExplore = () => {
    setShowExplore(true)
    setTimeout(() => {
      document.getElementById("explore")?.scrollIntoView({ behavior: "smooth" })
    }, 50)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; }

        .hero {
          min-height: 100vh;
          background: linear-gradient(to bottom, rgba(8,11,21,0.5) 0%, rgba(8,11,21,0.75) 100%),
                      url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80') center/cover no-repeat;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          font-family: 'Outfit', sans-serif;
          padding: 2rem;
        }

        .hero-content {
          max-width: 680px;
        }

        .hero-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          background: rgba(99,179,237,0.1);
          border: 1px solid rgba(99,179,237,0.2);
          padding: 0.3rem 0.9rem;
          border-radius: 50px;
          margin-bottom: 1.5rem;
        }

        .hero h1 {
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 700;
          color: #e2e8f0;
          line-height: 1.2;
          margin: 0 0 0.5rem;
        }

        .hero h1 span { color: #63b3ed; }

        .hero h4 {
          font-size: 1.1rem;
          font-weight: 400;
          color: rgba(210,220,240,0.6);
          margin: 0 0 1rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .hero p {
          font-size: 1rem;
          color: rgba(210,220,240,0.65);
          font-weight: 300;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .hero-btn {
          background: #63b3ed;
          color: #0a0e1a;
          border: none;
          padding: 0.75rem 2rem;
          border-radius: 8px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }

        .hero-btn:hover {
          background: #90cdf4;
          transform: translateY(-2px);
        }

        /* About */
        .about-section {
          background: #080b15;
          font-family: 'Outfit', sans-serif;
          padding: 5rem 0;
        }

        .about-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
        }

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
          margin: 0 0 1.2rem;
        }

        .about-text {
          color: rgba(180,200,230,0.6);
          font-size: 0.95rem;
          line-height: 1.8;
          font-weight: 300;
          max-width: 800px;
          margin-bottom: 4rem;
        }

        /* Trek grid */
        .trek-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .trek-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
        }

        .trek-card:hover {
          transform: translateY(-5px);
          border-color: rgba(99,179,237,0.3);
          box-shadow: 0 12px 36px rgba(0,0,0,0.4);
        }

        .trek-card img {
          width: 100%;
          height: 170px;
          object-fit: cover;
          display: block;
        }

        .trek-card-body {
          padding: 1.2rem;
        }

        .trek-card h4 {
          font-size: 0.95rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0 0 0.5rem;
        }

        .trek-card p {
          font-size: 0.82rem;
          color: rgba(180,200,230,0.55);
          line-height: 1.65;
          font-weight: 300;
          margin: 0;
        }

        /* CTA */
        .cta-box {
          background: rgba(99,179,237,0.06);
          border: 1px solid rgba(99,179,237,0.15);
          border-radius: 16px;
          padding: 2.5rem;
          text-align: center;
        }

        .cta-box p {
          color: rgba(180,200,230,0.6);
          font-size: 0.9rem;
          margin-bottom: 1.2rem;
          font-weight: 300;
        }

        .cta-box h3 {
          font-size: 1.6rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 0.5rem;
        }

        .cta-btn {
          display: inline-block;
          background: #63b3ed;
          color: #0a0e1a;
          padding: 0.7rem 2rem;
          border-radius: 8px;
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s;
          margin-top: 1rem;
        }

        .cta-btn:hover {
          background: #90cdf4;
          transform: translateY(-2px);
          color: #0a0e1a;
        }

        @media (max-width: 900px) {
          .trek-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .trek-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">🏔 Discover Nepal</span>
          <h1>Welcome to <span>Paaila</span></h1>
          <h4>Tour & Trek</h4>
          <p>Explore Nepal like never before — from the Himalayas to heritage cities.</p>
          {!showExplore && (
            <button className="hero-btn" onClick={handleExplore}>
              Explore Nepal
            </button>
          )}
        </div>
      </section>

      {/* Explore Section */}
      {showExplore && (
        <section className="about-section" id="explore">
          <div className="about-inner">
            <span className="section-label">About Nepal</span>
            <h2 className="section-title">A Land Like No Other</h2>
            <p className="about-text">
              Nestled in the heart of the Himalayas, Nepal is a land of breathtaking landscapes, rich culture, and ancient heritage. From the snow-capped peaks of Everest to the serene lakes of Pokhara and the dense jungles of Chitwan — Nepal offers a diverse range of experiences for every traveler. Whether you're trekking through the Annapurna region, exploring medieval Bhaktapur, or meditating in Lumbini, Nepal promises an unforgettable journey.
            </p>

            <span className="section-label">Top Destinations</span>
            <h2 className="section-title" style={{ marginBottom: '2rem' }}>Trekking Trails</h2>

            <div className="trek-grid">
              {treks.map((t, i) => (
                <div className="trek-card" key={i}>
                  <img src={t.img} alt={t.title} />
                  <div className="trek-card-body">
                    <h4>{t.title}</h4>
                    <p>{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="cta-box">
              <h3>Ready for your adventure?</h3>
              <p>Don't miss the opportunity to take the once-in-a-lifetime experience Nepal has to offer.</p>
              <Link to="/services/trek/trekking" className="cta-btn">
                Book Your Trip Now
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default Home