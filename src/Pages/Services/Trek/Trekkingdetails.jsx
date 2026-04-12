import React from 'react'
import './Trekkingdetails.css';
import { Link, useParams } from 'react-router-dom';
import { FaMapMarkerAlt, FaMoneyBillWave, FaClock, FaRoute } from 'react-icons/fa'
import everestRoute from '../../../assets/routes/everest-route.jpg';
import annapurnaRoute from '../../../assets/routes/annapurna-route.jpg';
import langtangRoute from '../../../assets/routes/langtang-route.jpg';
import manasluRoute from '../../../assets/routes/manaslu-route.jpg';
import ghorepaniRoute from '../../../assets/routes/ghorepani-route.jpg';
import makaluRoute from '../../../assets/routes/makalu-route.jpg';
import kanchenjungaRoute from '../../../assets/routes/kanchenjunga-route.jpg';
import uppermustangRoute from '../../../assets/routes/uppermustang-route.jpg';
import rolwalingRoute from '../../../assets/routes/rolwaling-route.jpg';
import dolpoRoute from '../../../assets/routes/dolpo-route.jpg';

const trekkingDetails = {
    everest: { name: 'Everest Base Camp', location: 'Solukhumbu, Nepal', cost: 'Rs. 150,000', duration: '14 Days', path: 'Lukla - Namche - Tengboche - Dingboche - Lobuche - Gorakshep - EBC', image: 'https://www.mountainmonarch.com/_next/image?url=https%3A%2F%2Fmedia.app.mountainmonarch.com%2Fuploads%2Ffullbanner%2Fchola-pass-trekking.webp&w=1920&q=75&dpl=dpl_3pBi85Rj1nfamHqpHv6D6bDS2Z3r', route: everestRoute },
    annapurna: { name: 'Annapurna Circuit', location: 'Annapurna Region, Nepal', cost: 'Rs. 120,000', duration: '18 Days', path: 'Besisahar - Chame - Manang - Thorong La - Muktinath - Tatopani - Pokhara', image: 'https://imgs.search.brave.com/GCWth7qe7cGVWmZfKvzAsvbxShIRE3NQqTcBIsMhmIc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cubXVjaGJldHRlcmFkdmVudHVyZXMuY29tL21hZ2F6aW5lL2NvbnRlbnQvaW1hZ2VzLzIwMTkvMDUvMjMxNDQxNDUvQW5uYXB1cm5hLUNpcmN1aXQtNi0xNjAweDEwNjcuanBlZw', route: annapurnaRoute },
    langtang: { name: 'Langtang Valley', location: 'Rasuwa, Nepal', cost: 'Rs. 80,000', duration: '10 Days', path: 'Syabrubesi - Lama Hotel - Langtang Village - Kyanjin Gompa - Return', image: 'https://cdn.stunningnepal.com/wp-content/uploads/2019/02/Langtang-Valley-Trekking.jpeg', route: langtangRoute },
    manaslu: { name: 'Manaslu Circuit', location: 'Gorkha, Nepal', cost: 'Rs. 130,000', duration: '16 Days', path: 'Soti Khola - Maccha Khola - Jagat - Deng - Samagaun - Larkya La - Bimthang', image: 'https://www.nepalhightrek.com/wp-content/uploads/2023/10/Manaslu-Trek-in-September.jpg', route: manasluRoute },
    ghorepani: { name: 'Ghorepani Poon Hill', location: 'Myagdi, Nepal', cost: 'Rs. 40,000', duration: '5 Days', path: 'Nayapul - Tikhedhunga - Ghorepani - Poon Hill - Tadapani - Ghandruk', image: 'https://w0.peakpx.com/wallpaper/525/780/HD-wallpaper-ghorepani-poon-hill-trek-nepal-nature-mountain-travel.jpg', route: ghorepaniRoute },
    makalu: { name: 'Makalu Base Camp', location: 'Makalu Barun National Park, Nepal', cost: 'Rs. 140,000', duration: '20 Days', path: 'Num - Seduwa - Tashigaon - Khongma - MBC - Return', image: 'https://media.nepaltrekadventures.com/uploads/img/makalu-base-camp-route.webp', route: makaluRoute },
    kanchenjunga: { name: 'Kanchenjunga Trek', location: 'Taplejung, Nepal', cost: 'Rs. 160,000', duration: '22 Days', path: 'Taplejung - Mitlung - Ghunsa - Pangpema - Return', image: 'https://i.ytimg.com/vi/xu7zh13Vzjo/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBa9wN-OcA8gTMdLktU7p2jCCQ6yA', route: kanchenjungaRoute },
    uppermustang: { name: 'Upper Mustang', location: 'Mustang, Nepal', cost: 'Rs. 200,000', duration: '14 Days', path: 'Jomsom - Kagbeni - Lo Manthang - Return', image: 'https://www.shutterstock.com/shutterstock/videos/3704776631/thumb/1.jpg?ip=x480', route: uppermustangRoute },
    rolwaling: { name: 'Rolwaling Trek', location: 'Dolakha, Nepal', cost: 'Rs. 125,000', duration: '15 Days', path: 'Charikot - Beding - Na - Tso Rolpa - Tashi Lapcha Pass - Thame', image: 'https://www.nepalsanctuarytreks.com/wp-content/uploads/2025/04/f9e52c40-eeb7-4374-8b0c-f63c764cb4f3-1-1.jpeg', route: rolwalingRoute },
    dolpo: { name: 'Upper Dolpo', location: 'Dolpa, Nepal', cost: 'Rs. 180,000', duration: '21 Days', path: 'Jhupal - Dunai - Shey Gompa - Phoksundo - Return', image: 'https://media.istockphoto.com/id/1464694001/photo/drone-shot-of-phoksundo-lake-surrounded-by-mounts-in-shey-phoksundo-national-park-ringmo-nelap.jpg?s=612x612&w=0&k=20&c=suJg2KLcEH45kw1gaFAo28gnfBCXqAp97fFK5MEKBtM=', route: dolpoRoute },
}

function Trekkingdetails() {
    const { id } = useParams();
    const place = trekkingDetails[id];

    if (!place) return (
        <div style={{ background: '#080b15', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif', color: 'rgba(180,200,230,0.6)' }}>
            Trek not found. <Link to="/services/trek/trekking" style={{ color: '#63b3ed', marginLeft: '0.5rem' }}>Go back</Link>
        </div>
    )

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

                .td-page {
                    background: #080b15;
                    min-height: 100vh;
                    font-family: 'Outfit', sans-serif;
                    padding: 3rem 0 5rem;
                }

                .td-inner {
                    max-width: 860px;
                    margin: 0 auto;
                    padding: 0 2rem;
                }

                .td-back {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    font-size: 0.82rem;
                    font-weight: 500;
                    color: rgba(180,200,230,0.4);
                    text-decoration: none;
                    margin-bottom: 2rem;
                    transition: color 0.2s;
                }

                .td-back:hover { color: #63b3ed; }

                .td-banner {
                    width: 100%;
                    height: 380px;
                    object-fit: cover;
                    border-radius: 16px;
                    display: block;
                    margin-bottom: 2rem;
                    border: 1px solid rgba(255,255,255,0.07);
                }

                .td-label {
                    font-size: 0.72rem;
                    font-weight: 600;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: #63b3ed;
                    display: block;
                    margin-bottom: 0.5rem;
                }

                .td-title {
                    font-size: clamp(1.6rem, 3vw, 2.2rem);
                    font-weight: 700;
                    color: #e2e8f0;
                    margin: 0 0 2rem;
                }

                .td-info-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 1rem;
                    margin-bottom: 1.5rem;
                }

                .td-info-card {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.07);
                    border-radius: 12px;
                    padding: 1rem 1.2rem;
                    display: flex;
                    align-items: center;
                    gap: 0.9rem;
                }

                .td-info-icon {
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
                }

                .td-info-label {
                    font-size: 0.68rem;
                    font-weight: 600;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    color: rgba(99,179,237,0.6);
                    margin-bottom: 0.2rem;
                }

                .td-info-value {
                    font-size: 0.88rem;
                    font-weight: 500;
                    color: #e2e8f0;
                }

                .td-path-card {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.07);
                    border-radius: 12px;
                    padding: 1.2rem 1.4rem;
                    margin-bottom: 2.5rem;
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                }

                .td-path-text {
                    font-size: 0.88rem;
                    color: rgba(180,200,230,0.7);
                    line-height: 1.7;
                    font-weight: 300;
                }

                .td-route-label {
                    font-size: 0.72rem;
                    font-weight: 600;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #63b3ed;
                    margin-bottom: 1rem;
                    display: block;
                }

                .td-route-img {
                    width: 100%;
                    border-radius: 14px;
                    border: 1px solid rgba(255,255,255,0.07);
                    display: block;
                    margin-bottom: 2.5rem;
                }

                @media (max-width: 560px) {
                    .td-info-grid { grid-template-columns: 1fr; }
                    .td-banner { height: 220px; }
                }
            `}</style>

            <div className="td-page">
                <div className="td-inner">
                    <Link to="/services/trek/trekking" className="td-back">← Back to Treks</Link>
                    <img src={place.image} alt={place.name} className="td-banner" />
                    <span className="td-label">Trek Details</span>
                    <h2 className="td-title">{place.name}</h2>

                    <div className="td-info-grid">
                        <div className="td-info-card">
                            <div className="td-info-icon"><FaMapMarkerAlt /></div>
                            <div>
                                <p className="td-info-label">Location</p>
                                <p className="td-info-value">{place.location}</p>
                            </div>
                        </div>
                        <div className="td-info-card">
                            <div className="td-info-icon"><FaMoneyBillWave /></div>
                            <div>
                                <p className="td-info-label">Cost</p>
                                <p className="td-info-value">{place.cost}</p>
                            </div>
                        </div>
                        <div className="td-info-card">
                            <div className="td-info-icon"><FaClock /></div>
                            <div>
                                <p className="td-info-label">Duration</p>
                                <p className="td-info-value">{place.duration}</p>
                            </div>
                        </div>
                    </div>

                    <div className="td-path-card">
                        <div className="td-info-icon"><FaRoute /></div>
                        <div>
                            <p className="td-info-label">Trek Path</p>
                            <p className="td-path-text">{place.path}</p>
                        </div>
                    </div>

                    <span className="td-route-label">Route Map</span>
                    <img src={place.route} alt={`${place.name} Route`} className="td-route-img" />

                    <Link to="/services/trek/trekking" className="td-back">← Back to Treks</Link>
                </div>
            </div>
        </>
    )
}

export default Trekkingdetails