import { Suspense } from 'react';
import Link from 'next/link';
import { findRegulations, Regulation } from '@/utils/regulationSearch';
import styles from './search.module.css';
import { CompareButton } from '@/app/components/CompareButton';

interface SearchResultsProps {
    query: string;
    regulations: Regulation[];
}

function SearchResults({ query, regulations }: SearchResultsProps) {
    if (!query) {
        return (
            <div className={styles.noResults}>
                <p>請在右上角搜尋欄位輸入關鍵字進行法規檢索。</p>
            </div>
        );
    }

    if (regulations.length === 0) {
        return (
            <div className={styles.noResults}>
                <p>找不到符合 <strong>&quot;{query}&quot;</strong> 的法規條文。</p>
            </div>
        );
    }

    return (
        <div className={styles.resultsList}>
            <h3 className={styles.resultsTitle}>
                找到 {regulations.length} 條結果，關鍵字：&quot;{query}&quot;
            </h3>
            {regulations.map((reg) => (
                <article key={reg.id} className={styles.resultCard}>
                    <div className={styles.cardHeader}>
                        <h4 className={styles.cardTitle}>
                            {reg.title} <span className={styles.badge}>{reg.category}</span>
                        </h4>
                    </div>
                    <p className={styles.cardContent}>
                        {reg.content.length > 150 ? `${reg.content.substring(0, 150)}...` : reg.content}
                    </p>
                    <div className={styles.cardFooter}>
                        <span className={styles.lastUpdated}>更新日期: {reg.lastUpdated}</span>
                        <CompareButton regulation={reg} />
                    </div>
                </article>
            ))}
        </div>
    );
}

export default async function SearchPage(props: {
    searchParams: Promise<{ q?: string }>;
}) {
    const searchParams = await props.searchParams;
    const query = searchParams.q || '';
    const results = findRegulations(query);

    return (
        <main className={`container ${styles.pageContainer}`}>
            <div className={styles.pageHeader}>
                <h1>法規檢索平台</h1>
            </div>

            <div className={styles.contentWrapper}>
                <aside className={styles.sidebar}>
                    <h2 className={styles.filterTitle}>篩選條件</h2>
                    <ul className={styles.filterList}>
                        <li className={styles.filterItem}>
                            <label><input type="radio" name="filter" defaultChecked /> <span>全部</span></label>
                        </li>
                        <li className={styles.filterItem}>
                            <label><input type="radio" name="filter" /> <span>基本法規</span></label>
                        </li>
                        <li className={styles.filterItem}>
                            <label><input type="radio" name="filter" /> <span>技術規則</span></label>
                        </li>
                        <li className={styles.filterItem}>
                            <label><input type="radio" name="filter" /> <span>消防法規</span></label>
                        </li>
                        <li className={styles.filterItem}>
                            <label><input type="radio" name="filter" /> <span>都市計畫</span></label>
                        </li>
                    </ul>
                </aside>

                <div className={styles.mainContent}>
                    <Suspense fallback={<div style={{ padding: '2rem' }}>載入中...</div>}>
                        <SearchResults query={query} regulations={results} />
                    </Suspense>
                </div>
            </div>
        </main>
    );
}
