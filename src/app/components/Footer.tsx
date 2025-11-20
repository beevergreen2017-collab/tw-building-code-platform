import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <div className={styles.copyright}>
                    © {new Date().getFullYear()} 台灣建築法規資訊平台. All rights reserved.
                </div>
                <div className={styles.links}>
                    <a href="#" className={styles.link}>隱私權政策</a>
                    <a href="#" className={styles.link}>使用條款</a>
                </div>
            </div>
        </footer>
    );
}
