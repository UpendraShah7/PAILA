import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const blogPosts = [
  {
    id: 1,
    title: "Top 5 Trekking Spots in the Himalayas",
    date: "July 18, 2025",
    category: "Trekking",
    image: "https://himalayantrekking.com/wp-content/uploads/2023/10/1-3.png",
    summary: "Explore the beauty and challenge of trekking in the Himalayas.",
    content: `Nepal is home to some of the most breathtaking trekking routes in the Himalayas. From snow-capped peaks to rich Sherpa culture, these trails offer an unforgettable experience. Here are the top 5 trekking spots you shouldn't miss:

1. **Everest Base Camp (EBC):** A world-famous trek that takes you to the foot of the highest mountain on Earth. Along the way, you'll pass through Namche Bazaar, Tengboche Monastery, and stunning glacier valleys.

2. **Annapurna Circuit:** Known for its diverse terrain, this trek circles the Annapurna massif and includes the dramatic Thorong La Pass at 5,416 meters.

3. **Langtang Valley:** Close to Kathmandu and less crowded, Langtang offers lush forests, Tamang villages, and views of Langtang Lirung.

4. **Manaslu Circuit:** A remote and less-traveled circuit, perfect for adventure seekers. It's a restricted area, so you'll need a special permit and guide.

5. **Upper Mustang:** Trek through the ancient Tibetan kingdom with desert landscapes, cave monasteries, and unique Mustangi culture. It's a journey back in time.`,
  },
  {
    id: 2,
    title: "What to Pack for Your Next Adventure",
    date: "July 10, 2025",
    category: "Tips",
    image: "https://tse4.mm.bing.net/th/id/OIP.t3Ti6GE-jQcHDEQZT6dhZAHaDt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    summary: "Packing smart is key to a successful adventure in Nepal.",
    content: `Packing right is crucial for any trip in Nepal. Here's what to bring...`,
  },
  {
    id: 3,
    title: "Group Trips vs. Solo Travel: Which is Better?",
    date: "July 5, 2025",
    category: "Travel",
    image: "https://tse2.mm.bing.net/th/id/OIP.4XQL28bl-QObHhgUHdQI_QHaEK?r=0&cb=thfc1&w=800&h=450&rs=1&pid=ImgDetMain&o=7&rm=3",
    summary: "Compare the pros and cons of traveling solo vs. with a group.",
    content: `Nepal offers incredible opportunities for both solo travelers and group adventurers...`,
  },
];

const Blog = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

        .blog-section {
          background: #080b15;
          padding: 5rem 0;
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
        }

        .blog-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .blog-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .blog-header span {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #63b3ed;
          display: block;
          margin-bottom: 0.5rem;
        }

        .blog-header h2 {
          font-size: 2.2rem;
          font-weight: 700;
          color: #e2e8f0;
          margin: 0 0 0.75rem;
        }

        .blog-header p {
          color: rgba(180,200,230,0.55);
          font-size: 0.95rem;
          font-weight: 300;
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .blog-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
        }

        .blog-card:hover {
          transform: translateY(-6px);
          border-color: rgba(99,179,237,0.3);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }

        .blog-card-img {
          width: 100%;
          height: 190px;
          object-fit: cover;
          display: block;
        }

        .blog-card-body {
          padding: 1.4rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .blog-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .blog-category {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0a0e1a;
          background: #63b3ed;
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
        }

        .blog-date {
          font-size: 0.78rem;
          color: rgba(180,200,230,0.4);
          font-weight: 300;
        }

        .blog-card h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0 0 0.6rem;
          line-height: 1.4;
        }

        .blog-card p {
          font-size: 0.83rem;
          color: rgba(180,200,230,0.55);
          line-height: 1.65;
          font-weight: 300;
          margin: 0 0 1.2rem;
          flex: 1;
        }

        .blog-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 600;
          color: #63b3ed;
          text-decoration: none;
          transition: gap 0.2s, color 0.2s;
          margin-top: auto;
        }

        .blog-link:hover {
          gap: 0.7rem;
          color: #90cdf4;
        }

        @media (max-width: 900px) {
          .blog-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .blog-grid { grid-template-columns: 1fr; }
          .blog-header h2 { font-size: 1.7rem; }
        }
      `}</style>

      <section className="blog-section">
        <div className="blog-inner">
          <div className="blog-header">
            <span>From Our Journal</span>
            <h2>Latest Blog Posts</h2>
            <p>Tips, stories, and guides for your next Nepal adventure.</p>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <div className="blog-card" key={post.id}>
                <img src={post.image} alt={post.title} className="blog-card-img" />
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="blog-category">{post.category}</span>
                    <span className="blog-date">{post.date}</span>
                  </div>
                  <h4>{post.title}</h4>
                  <p>{post.summary}</p>
                  <Link to={`/blog/blogdetails/${post.id}`} className="blog-link">
                    Read More <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
export { blogPosts };