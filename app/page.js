import Link from "next/link";
import { posts } from "./data/posts";
import styles from "./page.module.css";

export default function Home() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Welcome to My Blog</h1>
                <p className={styles.subtitle}>
                    Discover the latest articles about web development, Next.js, and React.
                </p>
            </header>
            
            <section className={styles.postsSection}>
                <h2 className={styles.sectionTitle}>Latest Posts</h2>
                <div className={styles.postsGrid}>
                    {posts.map((post) => (
                        <article key={post.id} className={styles.postCard}>
                            <div className={styles.postHeader}>
                                <span className={styles.postDate}>{post.date}</span>
                                <h3 className={styles.postTitle}>{post.title}</h3>
                            </div>
                            <p className={styles.postExcerpt}>
                                {post.content.substring(0, 150)}...
                            </p>
                            <Link href={`/post/${post.id}`} className={styles.readMore}>
                                Read More →
                            </Link>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
