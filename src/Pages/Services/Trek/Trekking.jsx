import React from 'react'
import { Link } from 'react-router-dom'

const trekkingData = [
  { id: 'everest', name: 'Everest Base Camp', image: 'https://media.istockphoto.com/id/695677904/photo/signpost-way-to-m-t-everest-b-c.jpg?s=612x612&w=0&k=20&c=pyRyMrU9DpfRZtjuCBpG0dv1azH_Z-g2EPkIo6hccng=' },
  { id: 'annapurna', name: 'Annapurna Circuit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI1HK6pO6jVxQNhuFMXLAXfPOMG4U17jRFGg&s' },
  { id: 'langtang', name: 'Langtang Valley', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkYoxF_Uyis8_jZBUSALV6RHmQVuALqmNigQ&s' },
  { id: 'manaslu', name: 'Manaslu Circuit', image: 'https://www.nepalhightrek.com/wp-content/uploads/2023/10/Manaslu-Trek-in-September.jpg' },
  { id: 'ghorepani', name: 'Ghorepani Poon Hill', image: 'https://w0.peakpx.com/wallpaper/525/780/HD-wallpaper-ghorepani-poon-hill-trek-nepal-nature-mountain-travel.jpg' },
  { id: 'makalu', name: 'Makalu Base Camp', image: 'https://media.nepaltrekadventures.com/uploads/img/makalu-base-camp-route.webp' },
  { id: 'kanchenjunga', name: 'Kanchenjunga Trek', image: 'https://i.ytimg.com/vi/xu7zh13Vzjo/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBa9wN-OcA8gTMdLktU7p2jCCQ6yA' },
  { id: 'uppermustang', name: 'Upper Mustang', image: 'https://www.shutterstock.com/shutterstock/videos/3704776631/thumb/1.jpg?ip=x480' },
  { id: 'rolwaling', name: 'Rolwaling Trek', image: 'https://www.nepalsanctuarytreks.com/wp-content/uploads/2025/04/f9e52c40-eeb7-4374-8b0c-f63c764cb4f3-1-1.jpeg' },
  { id: 'dolpo', name: 'Upper Dolpo', image: 'https://media.istockphoto.com/id/1464694001/photo/drone-shot-of-phoksundo-lake-surrounded-by-mounts-in-shey-phoksundo-national-park-ringmo-nelap.jpg?s=612x612&w=0&k=20&c=suJg2KLcEH45kw1gaFAo28gnfBCXqAp97fFK5MEKBtM=' },
]

function Trekking() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .trek-page {
          background: #080b15;
          min-height: 100vh;
          font-family: 'Outfit', sans-serif;
          padding: 5rem 0;
        }

        .trek-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .trek-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .trek-header span {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          display: block;
          margin-bottom: 0.5rem;
        }

        .trek-header h2 {
          font-size: 2rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0;
        }

        .trek-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.2rem;
          margin-bottom: 3rem;
        }

        .trek-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          overflow: hidden;
          text-decoration: none;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
          display: block;
        }

        .trek-card:hover {
          transform: translateY(-5px);
          border-color: rgba(99,179,237,0.3);
          box-shadow: 0 12px 36px rgba(0,0,0,0.4);
        }

        .trek-card img {
          width: 100%;
          height: 140px;
          object-fit: cover;
          display: block;
        }

        .trek-card-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: #e2e8f0;
          padding: 0.9rem 1rem;
          text-align: center;
        }

        .trek-back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 500;
          color: rgba(180,200,230,0.4);
          text-decoration: none;
          transition: color 0.2s;
        }

        .trek-back:hover { color: #63b3ed; }

        @media (max-width: 900px) {
          .trek-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 600px) {
          .trek-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <div className="trek-page">
        <div className="trek-inner">
          <div className="trek-header">
            <span>Explore Nepal</span>
            <h2>Trekking Destinations</h2>
          </div>

          <div className="trek-grid">
            {trekkingData.map((a) => (
              <Link key={a.id} className="trek-card" to={`/services/trek/trekkingdetails/${a.id}`}>
                <img src={a.image} alt={a.name} />
                <p className="trek-card-name">{a.name}</p>
              </Link>
            ))}
          </div>

          <Link to="/services" className="trek-back">← Back to Services</Link>
        </div>
      </div>
    </>
  )
}

export default Trekking