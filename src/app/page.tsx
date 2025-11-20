'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const commonRegulations = [
    { name: '建築法', href: '/search?q=建築法' },
    { name: '建築技術規則', href: '/search?q=建築技術規則' },
    { name: '消防法', href: '/search?q=消防法' },
    { name: '都市計畫法', href: '/search?q=都市計畫法' },
  ];

  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>
        探索台灣建築法規
      </h1>
      <p className={styles.subtitle}>
        快速檢索、分析與視覺化台灣建築相關法規。
        <br />
        專為建築師、工程師與相關從業人員打造的現代化工具。
      </p>

      <div className={styles.searchContainer}>
        <form onSubmit={handleSearch} className={styles.searchInputWrapper}>
          <Search className={styles.searchIcon} size={20} />
          <input
            type="text"
            placeholder="搜尋法規名稱、關鍵字或條文..."
            className={styles.searchInput}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </div>

      <div className={styles.quickLinks}>
        <span className={styles.quickLinksLabel}>快速連結：</span>
        {commonRegulations.map((reg) => (
          <Link key={reg.name} href={reg.href} className={styles.tag}>
            {reg.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
