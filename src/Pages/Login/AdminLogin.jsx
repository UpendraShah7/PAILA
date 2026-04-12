import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaKey } from 'react-icons/fa';

const AdminLogin = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .admin-page {
          min-height: 100vh;
          background: #080b15;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Outfit', sans-serif;
          padding: 2rem;
        }

        .admin-box {
          width: 100%;
          max-width: 420px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 2.5rem;
        }

        .admin-badge {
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

        .admin-title {
          font-size: 1.7rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 0.4rem;
        }

        .admin-subtitle {
          font-size: 0.83rem;
          color: rgba(180,200,230,0.45);
          font-weight: 300;
          margin-bottom: 2rem;
        }

        .admin-divider {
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

        .admin-submit {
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

        .admin-submit:hover {
          background: #90cdf4;
          transform: translateY(-1px);
        }

        .admin-back {
          text-align: center;
          margin-top: 1.2rem;
          font-size: 0.82rem;
          color: rgba(180,200,230,0.4);
          cursor: pointer;
          transition: color 0.2s;
        }

        .admin-back:hover { color: #63b3ed; }
      `}</style>

      <div className="admin-page">
        <div className="admin-box">
          <span className="admin-badge">Restricted</span>
          <h2 className="admin-title">Admin Login</h2>
          <p className="admin-subtitle">Enter your credentials to access the admin panel.</p>
          <hr className="admin-divider" />

          <form action="admin_login.php" method="post">
            <div className="field">
              <label htmlFor="admin-username">Username</label>
              <div className="input-wrap">
                <FaUser className="input-icon" />
                <input type="text" id="admin-username" name="username" placeholder="Enter username" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="admin-password">Password</label>
              <div className="input-wrap">
                <FaLock className="input-icon" />
                <input type="password" id="admin-password" name="password" placeholder="Enter password" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="admin-key">Admin Key</label>
              <div className="input-wrap">
                <FaKey className="input-icon" />
                <input type="text" id="admin-key" name="adminkey" placeholder="Enter admin key" required />
              </div>
            </div>

            <button type="submit" className="admin-submit">Login as Admin</button>
          </form>

          <p className="admin-back" onClick={() => navigate('/login')}>← Back to Login</p>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;