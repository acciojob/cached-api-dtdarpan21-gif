
import React, { useState, useEffect, useMemo } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Fetch API data
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await response.json();

        setPosts(data);
      } catch (error) {
        console.error(error);
        setError("Posts could not be loaded. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Memoize filtered posts
  const filteredPosts = useMemo(() => {
    console.log("Filtering posts...");

    return posts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  if (loading) {
    return <main className="status-message" role="status">Loading posts...</main>;
  }

  if (error) {
    return <main className="status-message" role="alert">{error}</main>;
  }

  return (
    <div className="container">
      <h1>Posts Dashboard</h1>

      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Total Posts: {filteredPosts.length}</h3>

      <div className="posts">
        {filteredPosts.map((post) => (
          <div className="post-card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <small>Post ID: {post.id}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
