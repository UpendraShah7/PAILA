import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "./Blog.jsx";
import ReactMarkdown from "react-markdown";

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogPosts.find((post) => post.id === parseInt(id));

  if (!blog) {
    return (
      <div style={{
        background: '#080b15', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Outfit, sans-serif', color: 'rgba(180,200,230,0.6)'
      }}>
        Blog not found.
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .bd-page {
          background: #080b15;
          min-height: 100vh;
          font-family: 'Outfit', sans-serif;
          padding: 3rem 0 5rem;
        }

        .bd-inner {
          max-width: 780px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .bd-back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 500;
          color: rgba(180,200,230,0.5);
          text-decoration: none;
          margin-bottom: 2rem;
          transition: color 0.2s;
        }

        .bd-back:hover { color: #63b3ed; }

        .bd-img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 16px;
          display: block;
          margin-bottom: 2rem;
          border: 1px solid rgba(255,255,255,0.07);
        }

        .bd-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .bd-category {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0a0e1a;
          background: #63b3ed;
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
        }

        .bd-date {
          font-size: 0.8rem;
          color: rgba(180,200,230,0.4);
          font-weight: 300;
        }

        .bd-title {
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-weight: 700;
          color: #e2e8f0;
          line-height: 1.3;
          margin: 0 0 1rem;
        }

        .bd-summary {
          font-size: 1rem;
          color: rgba(180,200,230,0.6);
          font-weight: 300;
          line-height: 1.7;
          border-left: 3px solid #63b3ed;
          padding-left: 1rem;
          margin-bottom: 2.5rem;
        }

        .bd-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
          margin-bottom: 2.5rem;
        }

        .bd-content {
          color: rgba(190,210,240,0.75);
          font-size: 0.95rem;
          line-height: 1.85;
          font-weight: 300;
        }

        .bd-content h1, .bd-content h2, .bd-content h3 {
          color: #e2e8f0;
          font-weight: 600;
          margin: 2rem 0 0.75rem;
        }

        .bd-content strong { color: #e2e8f0; font-weight: 600; }

        .bd-content p { margin-bottom: 1.2rem; }

        .bd-content ol, .bd-content ul {
          padding-left: 1.5rem;
          margin-bottom: 1.2rem;
        }

        .bd-content li { margin-bottom: 0.5rem; }

        .bd-content a { color: #63b3ed; text-decoration: none; }
        .bd-content a:hover { color: #90cdf4; }
      `}</style>

      <div className="bd-page">
        <div className="bd-inner">
          <Link to="/blog" className="bd-back">← Back to Blog</Link>

          <img src={blog.image} alt={blog.title} className="bd-img" />

          <div className="bd-meta">
            {blog.category && <span className="bd-category">{blog.category}</span>}
            <span className="bd-date">{blog.date}</span>
          </div>

          <h1 className="bd-title">{blog.title}</h1>
          <p className="bd-summary">{blog.summary}</p>

          <hr className="bd-divider" />

          <div className="bd-content">
            <ReactMarkdown>{blog.content}</ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetails;