import React, { useEffect, useState } from "react";
import "./Card.css";

// Renders a single post inside a card
// Usage: <Card /> or <Card postId={5} />
export default function Card({ postId = 1 }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // avoid setting state after unmount
    setLoading(true);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (isMounted) setPost(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.message || "Failed to load");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [postId]);

  return (
    <div className="card" style={{ overflow: "hidden" }}>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!loading && !error && post && (
        <>
          <img
            src={`https://picsum.photos/seed/${postId}/600/300`}
            alt="placeholder"
          />
          <h1>{post.title}</h1>
          <p>{post.body}</p>
        </>
      )}
    </div>
  );
}
