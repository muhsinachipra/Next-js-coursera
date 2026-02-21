import styles from "./page.module.css";

export default function AboutPage() {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>About This Blog</h1>
                <p className={styles.subtitle}>
                    A place where technology meets creativity
                </p>
            </header>

            <section className={styles.content}>
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Our Mission</h2>
                    <p className={styles.paragraph}>
                        Welcome to our blog! We are dedicated to sharing knowledge about modern web development, 
                        particularly focusing on Next.js, React, and the ever-evolving landscape of frontend technologies. 
                        Our goal is to provide high-quality, practical content that helps developers at all levels 
                        build better applications.
                    </p>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>What We Cover</h2>
                    <ul className={styles.list}>
                        <li>Next.js framework and its powerful features</li>
                        <li>React Server Components and modern React patterns</li>
                        <li>CSS Modules and styling best practices</li>
                        <li>Dynamic routing and navigation</li>
                        <li>Performance optimization techniques</li>
                        <li>Web development tips and tricks</li>
                    </ul>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Our Team</h2>
                    <p className={styles.paragraph}>
                        Our team consists of passionate developers and writers committed to innovation and excellence 
                        in everything we do. We believe in learning by doing and sharing our experiences with the 
                        community. Thank you for being part of our journey!
                    </p>
                </div>

                <div className={styles.cta}>
                    <h2 className={styles.ctaTitle}>Join Our Community</h2>
                    <p className={styles.ctaText}>
                        Explore our latest posts and stay updated with the newest trends in web development.
                    </p>
                    <a href="/" className={styles.button}>
                        Browse Posts
                    </a>
                </div>
            </section>
        </div>
    );
}
