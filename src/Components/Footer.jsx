import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegCopyright } from "react-icons/fa6"
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa6"
import { IoLogoYoutube } from "react-icons/io"
import logo from '../assets/logo.jpg'

function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:wght@600&display=swap');

        .footer-root {
          background: linear-gradient(180deg, #0d1120 0%, #080b15 100%);
          border-top: 1px solid rgba(99, 179, 237, 0.12);
          padding: 4rem 0 2.5rem;
          font-family: 'Outfit', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .footer-root::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #63b3ed55, #a78bfa55, transparent);
        }

        .footer-glow {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(99,179,237,0.04) 0%, transparent 70%);
          bottom: -150px;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
        }

        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: 1.2fr 1fr 1fr 1.1fr;
          gap: 3rem;
        }

        .footer-brand-logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #e2e8f0;
          text-decoration: none;
          letter-spacing: 0.04em;
          display: inline-block;
          margin-bottom: 1rem;
        }

        .footer-brand-logo span { color: #63b3ed; }

        .footer-brand-img {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          object-fit: cover;
          margin-bottom: 1rem;
          border: 1px solid rgba(99,179,237,0.2);
        }

        .footer-desc {
          color: rgba(180, 200, 230, 0.6);
          font-size: 0.85rem;
          line-height: 1.7;
          font-weight: 300;
        }

        .footer-col-title {
          font-family: 'Outfit', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #63b3ed;
          margin-bottom: 1.2rem;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-link {
          color: rgba(180, 200, 230, 0.65);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 400;
          transition: all 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .footer-link::before {
          content: '';
          width: 0;
          height: 1px;
          background: linear-gradient(90deg, #63b3ed, #a78bfa);
          transition: width 0.25s ease;
          flex-shrink: 0;
        }

        .footer-link:hover {
          color: #e2e8f0;
          padding-left: 4px;
        }

        .footer-link:hover::before {
          width: 12px;
        }

        .social-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-top: 0.25rem;
        }

        .social-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 0.8rem;
          border-radius: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          color: rgba(180, 200, 230, 0.7);
          text-decoration: none;
          font-size: 0.78rem;
          font-weight: 500;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .social-btn:hover {
          background: rgba(99,179,237,0.1);
          border-color: rgba(99,179,237,0.3);
          color: #e2e8f0;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(99,179,237,0.15);
        }

        .social-btn svg { font-size: 1rem; flex-shrink: 0; }

        .footer-contact-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          margin-bottom: 1rem;
        }

        .footer-contact-label {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(99,179,237,0.7);
        }

        .footer-contact-value {
          font-size: 0.875rem;
          color: rgba(180, 200, 230, 0.75);
          font-weight: 300;
        }

        .footer-divider {
          max-width: 1200px;
          margin: 2.5rem auto 0;
          padding: 0 2rem;
          border: none;
          border-top: 1px solid rgba(255,255,255,0.06);
        }

        .footer-copy {
          background: #080b15;
          padding: 1.2rem 0;
        }
          .footer-brand-img {
          height: 48px;
         width: auto;        
         border-radius: 8px;
         object-fit: contain;
         margin-bottom: 1rem;
         border: 1px solid rgba(99,179,237,0.2);
}

        .footer-copy-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .footer-copy-text {
          font-family: 'Outfit', sans-serif;
          font-size: 0.78rem;
          color: rgba(150, 170, 200, 0.45);
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin: 0;
        }

        .footer-copy-text strong { color: rgba(150,170,200,0.7); font-weight: 500; }

        .footer-copy-badge {
          font-family: 'Outfit', sans-serif;
          font-size: 0.72rem;
          color: rgba(99,179,237,0.5);
          letter-spacing: 0.05em;
        }

        @media (max-width: 900px) {
          .footer-inner {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 560px) {
          .footer-inner {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .footer-copy-inner { justify-content: center; text-align: center; }
        }
      `}</style>

      <footer className="footer-root">
        <div className="footer-glow" />
        <div className="footer-inner">

          {/* Brand */}
          {/* Brand */}
          <div>
            <Link to="/" className="footer-brand-logo">
              Pailaa<span>.</span>
            </Link>
            <p className="footer-desc">
              Your smart trek guiding companion. Plan, track, and explore trails with confidence and safety.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="footer-col-title">Quick Links</p>
            <ul className="footer-links">
              {[
                { to: '/', label: 'Home' },
                { to: '/services', label: 'Services' },
                { to: '/blog', label: 'Blog' },
                { to: '/contact', label: 'Contact' },
                { to: '/login', label: 'Login' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="footer-col-title">Follow Us</p>
            <div className="social-grid">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn">
                <FaFacebook /> Facebook
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn">
                <FaInstagram /> Instagram
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-btn">
                <IoLogoYoutube /> YouTube
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn">
                <FaTwitter /> Twitter
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="footer-col-title">Get In Touch</p>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Email</span>
              <span className="footer-contact-value">support@paaila.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Phone</span>
              <span className="footer-contact-value">+977-9856258892</span>
            </div>
          </div>

        </div>
        <hr className="footer-divider" />
      </footer>

      {/* Copyright */}
      <section className="footer-copy">
        <div className="footer-copy-inner">
          <p className="footer-copy-text">
            <FaRegCopyright />
            2025 &nbsp;<strong>Paaila</strong>. All rights reserved. Built for safe and seamless trekking adventures.
          </p>
          <span className="footer-copy-badge">Made in Nepal 🏔</span>
        </div>
      </section>
    </>
  )
}

export default Footer