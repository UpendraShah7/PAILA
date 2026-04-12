import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaUser } from 'react-icons/fa';

const Login = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .login-page {
          min-height: 100vh;
          background: #080b15;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Outfit', sans-serif;
          padding: 2rem;
        }

        .login-box {
          width: 100%;
          max-width: 420px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 2.5rem;
          text-align: center;
        }

        .login-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          display: block;
          margin-bottom: 0.5rem;
        }

        .login-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 0.4rem;
        }

        .login-subtitle {
          font-size: 0.83rem;
          color: rgba(180,200,230,0.45);
          font-weight: 300;
          margin-bottom: 2rem;
        }

        .login-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
          margin-bottom: 2rem;
        }

        .role-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 1rem 1.2rem;
          cursor: pointer;
          transition: all 0.25s ease;
          margin-bottom: 1rem;
          text-align: left;
          font-family: 'Outfit', sans-serif;
        }

        .role-btn:last-of-type { margin-bottom: 0; }

        .role-btn:hover {
          background: rgba(99,179,237,0.08);
          border-color: rgba(99,179,237,0.35);
          transform: translateY(-2px);
        }

        .role-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          flex-shrink: 0;
        }

        .role-icon.admin {
          background: rgba(99,179,237,0.12);
          color: #63b3ed;
        }

        .role-icon.user {
          background: rgba(167,139,250,0.12);
          color: #a78bfa;
        }

        .role-info { flex: 1; }

        .role-name {
          font-size: 0.92rem;
          font-weight: 600;
          color: #e2e8f0;
          display: block;
          margin-bottom: 0.15rem;
        }

        .role-desc {
          font-size: 0.76rem;
          color: rgba(180,200,230,0.45);
          font-weight: 300;
        }

        .role-arrow {
          color: rgba(180,200,230,0.3);
          font-size: 1rem;
          transition: color 0.2s, transform 0.2s;
        }

        .role-btn:hover .role-arrow {
          color: #63b3ed;
          transform: translateX(3px);
        }
      `}</style>

      <div className="login-page">
        <div className="login-box">
          <span className="login-label">Welcome to Paaila</span>
          <h2 className="login-title">Select Login Type</h2>
          <p className="login-subtitle">Choose how you'd like to continue.</p>
          <hr className="login-divider" />

          <button className="role-btn" onClick={() => navigate('/login/admin')}>
            <div className="role-icon admin"><FaShieldAlt /></div>
            <div className="role-info">
              <span className="role-name">Admin</span>
              <span className="role-desc">Manage treks, groups and users</span>
            </div>
            <span className="role-arrow">›</span>
          </button>

          <button className="role-btn" onClick={() => navigate('/login/user')}>
            <div className="role-icon user"><FaUser /></div>
            <div className="role-info">
              <span className="role-name">User</span>
              <span className="role-desc">Track your trek and stay connected</span>
            </div>
            <span className="role-arrow">›</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;