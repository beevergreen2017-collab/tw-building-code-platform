import Link from 'next/link';
import { Search, Menu } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContent}`}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>🏛️</span>
                    <span className={styles.logoText}>台灣建築法規資訊平台</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="/regulations" className={styles.navLink}>法規瀏覽</Link>
                    <Link href="/about" className={styles.navLink}>關於平台</Link>
                </nav>

                <div className={styles.actions}>
                    <button className="btn btn-ghost" aria-label="Search">
                        <Search size={20} />
                    </button>
                    <button className={`btn btn-ghost ${styles.mobileMenu}`} aria-label="Menu">
                        <Menu size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
}
