import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock } from 'react-icons/fa';

const UserLogin = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .user-page {
          min-height: 100vh;
          background: #080b15;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Outfit', sans-serif;
          padding: 2rem;
        }

        .user-box {
          width: 100%;
          max-width: 420px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 2.5rem;
        }

        .user-badge {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #0a0e1a;
          background: #63b3ed;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          margin-bottom: 0.75rem;
        }

        .user-title {
          font-size: 1.7rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 0.4rem;
        }

        .user-subtitle {
          font-size: 0.83rem;
          color: rgba(180,200,230,0.45);
          font-weight: 300;
          margin-bottom: 2rem;
        }

        .user-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
          margin-bottom: 2rem;
        }

        .field {
          margin-bottom: 1.2rem;
        }

        .field label {
          display: block;
          font-size: 0.78rem;
          font-weight: 500;
          color: rgba(180,200,230,0.6);
          letter-spacing: 0.05em;
          margin-bottom: 0.4rem;
        }

        .input-wrap {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 0.9rem;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(99,179,237,0.5);
          font-size: 0.8rem;
          pointer-events: none;
        }

        .field input {
          width: 100%;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 9px;
          padding: 0.7rem 0.9rem 0.7rem 2.4rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.88rem;
          color: #e2e8f0;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }

        .field input::placeholder { color: rgba(180,200,230,0.25); }

        .field input:focus {
          border-color: rgba(99,179,237,0.5);
          background: rgba(99,179,237,0.05);
        }

        .user-submit {
          width: 100%;
          background: #63b3ed;
          color: #0a0e1a;
          border: none;
          border-radius: 9px;
          padding: 0.8rem;
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
          margin-top: 0.5rem;
        }

        .user-submit:hover {
          background: #90cdf4;
          transform: translateY(-1px);
        }

        .user-back {
          text-align: center;
          margin-top: 1.2rem;
          font-size: 0.82rem;
          color: rgba(180,200,230,0.4);
          cursor: pointer;
          transition: color 0.2s;
        }

        .user-back:hover { color: #63b3ed; }
      `}</style>

      <div className="user-page">
        <div className="user-box">
          <span className="user-badge">Trekker</span>
          <h2 className="user-title">User Login</h2>
          <p className="user-subtitle">Welcome back! Sign in to continue your journey.</p>
          <hr className="user-divider" />

          <form action="user_login.php" method="post">
            <div className="field">
              <label htmlFor="user-username">Username</label>
              <div className="input-wrap">
                <FaUser className="input-icon" />
                <input type="text" id="user-username" name="username" placeholder="Enter username" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="user-password">Password</label>
              <div className="input-wrap">
                <FaLock className="input-icon" />
                <input type="password" id="user-password" name="password" placeholder="Enter password" required />
              </div>
            </div>

            <button type="submit" className="user-submit">Login as User</button>
          </form>

          <p className="user-back" onClick={() => navigate('/login')}>← Back to Login</p>
        </div>
      </div>
    </>
  );
};

export default UserLogin;