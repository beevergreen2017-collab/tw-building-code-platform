import { MOCK_REGULATIONS } from '@/data/mockRegulations';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ChevronRight } from 'lucide-react';
import styles from './regulation.module.css';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function RegulationPage({ params }: PageProps) {
    const { id } = await params;
    const regulation = MOCK_REGULATIONS.find(r => r.id === id);

    if (!regulation) {
        notFound();
    }

    // Find other articles in the same regulation to build the TOC
    const relatedArticles = MOCK_REGULATIONS.filter(
        r => r.title === regulation.title
    ).sort((a, b) => {
        // Simple sort by article number (naive string sort for now)
        return a.article.localeCompare(b.article, 'zh-TW', { numeric: true });
    });

    return (
        <div className={`container ${styles.container}`}>
            <aside className={styles.sidebar}>
                <div className={styles.tocTitle}>
                    <BookOpen size={16} />
                    目錄：{regulation.title}
                </div>
                <nav className={styles.tocList}>
                    {relatedArticles.map(item => (
                        <Link
                            key={item.id}
                            href={`/regulation/${item.id}`}
                            className={`${styles.tocItem} ${item.id === id ? styles.tocItemActive : ''}`}
                        >
                            {item.article}
                        </Link>
                    ))}
                </nav>
            </aside>

            <main className={styles.content}>
                <header className={styles.header}>
                    <div className={styles.breadcrumb}>
                        <span>法規瀏覽</span>
                        <ChevronRight size={14} />
                        <span>{regulation.category}</span>
                        <ChevronRight size={14} />
                        <span>{regulation.title}</span>
                    </div>
                    <h1 className={styles.title}>{regulation.title}</h1>
                    <div className={styles.meta}>
                        <span>{regulation.article}</span>
                        <span>最後更新：{regulation.lastUpdated}</span>
                    </div>
                </header>

                <article className={styles.articleSection}>
                    <h2 className={styles.articleTitle}>{regulation.article}</h2>
                    <div className={styles.articleContent}>
                        {regulation.content}
                    </div>
                </article>
            </main>
        </div>
    );
}
