'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter } from 'lucide-react';
import { MOCK_REGULATIONS, Regulation } from '@/data/mockRegulations';
import styles from './search.module.css';

import { Suspense } from 'react';

function SearchResults() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState<Regulation[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    useEffect(() => {
        if (query) {
            const filtered = MOCK_REGULATIONS.filter(reg =>
                reg.content.includes(query) ||
                reg.title.includes(query) ||
                reg.article.includes(query)
            );
            setResults(filtered);
        } else {
            setResults(MOCK_REGULATIONS);
        }
    }, [query]);

    const categories = ['All', ...Array.from(new Set(MOCK_REGULATIONS.map(r => r.category)))];

    const filteredResults = selectedCategory === 'All'
        ? results
        : results.filter(r => r.category === selectedCategory);

    return (
        <div className={`container ${styles.pageContainer}`}>
            <aside className={styles.sidebar}>
                <div className={styles.filterHeader}>
                    <Filter size={18} />
                    <span>篩選條件</span>
                </div>

                <div className={styles.filterGroup}>
                    <h3 className={styles.filterTitle}>法規類別</h3>
                    <div className={styles.filterOptions}>
                        {categories.map(cat => (
                            <label key={cat} className={styles.filterOption}>
                                <input
                                    type="radio"
                                    name="category"
                                    value={cat}
                                    checked={selectedCategory === cat}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                />
                                <span>{cat === 'All' ? '全部' : cat}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </aside>

            <main className={styles.mainContent}>
                <div className={styles.searchHeader}>
                    <h1>搜尋結果：{query}</h1>
                    <p className={styles.resultCount}>共找到 {filteredResults.length} 筆資料</p>
                </div>

                <div className={styles.resultsList}>
                    {filteredResults.length > 0 ? (
                        filteredResults.map(reg => (
                            <article key={reg.id} className={styles.resultCard}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.badge}>{reg.category}</span>
                                    <span className={styles.lastUpdated}>更新：{reg.lastUpdated}</span>
                                </div>
                                <h2 className={styles.cardTitle}>
                                    <Link href={`/regulation/${reg.id}`} className={styles.cardLink}>
                                        {reg.title} <span className={styles.articleNum}>{reg.article}</span>
                                    </Link>
                                </h2>
                                <p className={styles.cardContent}>{reg.content}</p>
                            </article>
                        ))
                    ) : (
                        <div className={styles.noResults}>
                            <p>找不到符合的法規條文。</p>
                        </div>
                    )}
                </div>

            </main >
        </div >
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="container" style={{ padding: '2rem' }}>載入搜尋結果...</div>}>
            <SearchResults />
        </Suspense>
    );
}
