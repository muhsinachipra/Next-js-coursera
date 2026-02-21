import Link from "next/link";
import styles from "./Post.module.css";

export default function Post({ post }) {
    return (
        <article className={styles.container}>
            <Link href="/" className={styles.backLink}>
                ← Back to Home
            </Link>
            <header className={styles.header}>
                {post.date && (
                    <span className={styles.date}>{post.date}</span>
                )}
                <h1 className={styles.title}>{post.title}</h1>
            </header>
            <div className={styles.content}>{post.content}</div>
        </article>
    );
}
