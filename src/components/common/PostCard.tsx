// ─── PostCard Component ────────────────────────────────────────────────────────
// Concept #5: CSS Modules / Styling
// Concept #2: Functional Components with Props

import styles from "./PostCard.module.css";

interface PostCardProps {
  title: string;
  body: string;
  userId: number;
}

const PostCard = ({ title, body, userId }: PostCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.userId}>User #{userId}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </div>
  );
};

export default PostCard;
