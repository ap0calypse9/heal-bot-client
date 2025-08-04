import React, { useEffect, useState } from 'react';
import axios from 'axios';

const InspirationFeed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        setPosts(res.data.posts || []);
      } catch (err) {
        console.error('Error loading posts:', err);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>📽️ Inspirational Feed</h2>
      {posts.length === 0 ? (
        <p>Loading content...</p>
      ) : (
        posts.map((post, idx) => (
          <div
            key={idx}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '1rem',
              marginBottom: '1.5rem',
              background: '#f8f9fa',
            }}
          >
            <h4>{post.title || 'Untitled Post'}</h4>
            {post.text && <p>{post.text}</p>}
            {post.image && <img src={post.image} alt="content" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />}
            {post.video && (
              <div style={{ marginTop: '1rem' }}>
                <iframe
                  width="100%"
                  height="300"
                  src={post.video}
                  title="Faith-based Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default InspirationFeed;
