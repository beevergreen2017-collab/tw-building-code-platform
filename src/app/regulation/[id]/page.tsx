import { getRegulationById } from '@/utils/regulationSearch';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ChevronRight } from 'lucide-react';
import styles from './regulation.module.css';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function RegulationPage(props: PageProps) {
    const params = await props.params;
    const id = parseInt(params.id, 10);
    const regulation = getRegulationById(id);

    if (!regulation) {
        notFound();
    }

    return (
        <div className={`container ${styles.container}`}>
            <main className={styles.content} style={{ width: '100%' }}>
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
                        <span>最後更新：{regulation.lastUpdated}</span>
                    </div>
                </header>

                <article className={styles.articleSection}>
                    <div className={styles.articleContent}>
                        {regulation.content}
                    </div>
                </article>
            </main>
        </div>
    );
}
