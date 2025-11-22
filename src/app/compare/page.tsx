'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getRegulationsByIds, Regulation } from '@/utils/regulationSearch';
import { analyzeRegulations, AnalysisResult } from '@/utils/api';
import styles from './compare.module.css';

function CompareContent() {
    const searchParams = useSearchParams();
    const idsString = searchParams.get('ids');

    const [regulationsToCompare, setRegulationsToCompare] = useState<Regulation[]>([]);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!idsString) {
            setError('URL 參數錯誤：未提供要比較的法規 ID。');
            setIsLoading(false);
            return;
        }

        const ids = idsString.split(',').map(id => parseInt(id.trim()));

        // Use the new helper function to get regulations by IDs
        const regulations = getRegulationsByIds(ids);

        if (regulations.length < 2) {
            setError('請至少選擇兩條有效的法規進行比較。');
            setIsLoading(false);
            return;
        }

        setRegulationsToCompare(regulations);

        const fetchAnalysis = async () => {
            try {
                setError(null);
                setIsLoading(true);

                const result = await analyzeRegulations(regulations);

                setAnalysisResult(result);

            } catch (err) {
                console.error("Gemini API 呼叫失敗:", err);
                setError(err instanceof Error ? err.message : '執行分析時發生未知錯誤。');
            } finally {
                setIsLoading(false);
            }
        };

        fetchAnalysis();

    }, [idsString]);

    if (isLoading) {
        return (
            <div className={styles.loadingContainer}>
                <p className={styles.loadingText}>
                    正在分析法規差異與共通點...
                </p>
                <p className={styles.loadingSubtext}>（首次呼叫可能需要數秒）</p>
            </div>
        );
    }

    if (error) {
        return <div className={styles.errorContainer}>錯誤：{error}</div>;
    }

    if (!analysisResult) {
        return <div className={styles.emptyContainer}>無法獲取分析結果。</div>;
    }

    return (
        <main className={styles.container}>
            <h1 className={styles.title}>
                法規比較結果
            </h1>

            <h2 className={styles.subtitle}>被比較的法規 ({regulationsToCompare.length} 條)</h2>
            <div className={styles.regulationsGrid}>
                {regulationsToCompare.map(reg => (
                    <div key={reg.id} className={styles.regulationCard}>
                        {reg.title}
                    </div>
                ))}
            </div>

            <div className={styles.analysisSection}>

                <section className={styles.card}>
                    <h2 className={`${styles.cardTitle} ${styles.summaryTitle}`}>總結摘要</h2>
                    <p className={styles.cardContent}>{analysisResult.summary}</p>
                </section>

                <section className={styles.card}>
                    <h2 className={`${styles.cardTitle} ${styles.differencesTitle}`}>主要差異點</h2>
                    <ul className={styles.list}>
                        {analysisResult.differences.map((diff, index) => (
                            <li key={index}>{diff}</li>
                        ))}
                    </ul>
                </section>

                <section className={styles.card}>
                    <h2 className={`${styles.cardTitle} ${styles.commonalitiesTitle}`}>共通之處</h2>
                    <ul className={styles.list}>
                        {analysisResult.commonalities.map((common, index) => (
                            <li key={index}>{common}</li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
}

export default function ComparePage() {
    return (
        <Suspense fallback={<div className={styles.loadingContainer}>載入中...</div>}>
            <CompareContent />
        </Suspense>
    );
}
