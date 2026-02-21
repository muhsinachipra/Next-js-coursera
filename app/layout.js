import Link from 'next/link';
import './globals.css';
import styles from './layout.module.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className={styles.nav}>
          <div className={styles.navContainer}>
            <Link href="/" className={styles.logo}>
              My Blog
            </Link>
            <ul className={styles.navList}>
              <li><Link href="/" className={styles.navLink}>Home</Link></li>
              <li><Link href="/about" className={styles.navLink}>About</Link></li>
            </ul>
          </div>
        </nav>
        <main className={styles.main}>{children}</main>
        <footer className={styles.footer}>
          <p>&copy; 2024 My Blog. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
