import { useState, useEffect } from "react";
import ConceptBadge from "../components/common/ConceptBadge";
import PostCard from "../components/common/PostCard";
import Button from "../components/ui/Button";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

const Posts = () => {
  // Concept #4: Loading & Error States
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Concept #1: Basic API GET Call
  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=9");
      if (!response.ok) throw new Error("Failed to fetch posts");
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container">
      <header className="page-header">
        <div className="flex justify-center mb-md">
          <div className="concept-badge-group">
            <ConceptBadge concept="state" label="Async State" />
            <ConceptBadge concept="setup" label="API Fetch" />
            <ConceptBadge concept="render" label="Conditional UI" />
          </div>
        </div>
        <h1 className="page-title">Global Posts</h1>
        <p className="page-subtitle">
          Demonstrating API calls, loading indicators, and error handling.
        </p>
      </header>

      <section className="section">
        {/* Concept #4: Loading State */}
        {isLoading && (
          <div className="empty-state">
            <div className="navbar__logo mb-md" style={{ margin: '0 auto', animation: 'spin 1s linear infinite' }}>↻</div>
            <h3 className="empty-state__title">Fetching data...</h3>
            <p className="empty-state__desc">Connecting to JSONPlaceholder API.</p>
          </div>
        )}

        {/* Concept #4: Error State */}
        {error && (
          <div className="empty-state" style={{ borderColor: 'var(--accent-danger)' }}>
            <div className="empty-state__icon">⚠️</div>
            <h3 className="empty-state__title" style={{ color: 'var(--accent-danger)' }}>Error</h3>
            <p className="empty-state__desc mb-md">{error}</p>
            <Button label="Try Again" onClick={fetchPosts} variant="primary" />
          </div>
        )}

        {/* Concept #7: List Rendering */}
        {!isLoading && !error && (
          <div className="info-grid">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                title={post.title}
                body={post.body}
                userId={post.userId}
              />
            ))}
          </div>
        )}
      </section>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Posts;
