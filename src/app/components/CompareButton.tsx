'use client';

import { Regulation } from '@/utils/regulationSearch';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './CompareButton.module.css';

// Global state for comparison list (simple in-memory implementation)
const compareList: Regulation[] = [];

export function CompareButton({ regulation }: { regulation: Regulation }) {
    const [isAdded, setIsAdded] = useState(false);
    const router = useRouter();

    const handleToggle = () => {
        const index = compareList.findIndex(r => r.id === regulation.id);

        if (index > -1) {
            // Remove from list
            compareList.splice(index, 1);
            setIsAdded(false);
        } else {
            // Add to list
            if (compareList.length >= 5) {
                alert('最多只能選擇 5 條法規進行比較！');
                return;
            }
            compareList.push(regulation);
            setIsAdded(true);
        }

        console.log('當前比較列表:', compareList);
    };

    const handleCompare = () => {
        if (compareList.length < 2) {
            alert('請至少選擇 2 條法規才能進行比較！');
            return;
        }

        const ids = compareList.map(r => r.id).join(',');
        router.push(`/compare?ids=${ids}`);
    };

    // Check if regulation is in the list (using global state + local state for reactivity)
    // Note: In a real app, we'd use a proper state manager so all buttons update. 
    // Here, only the clicked button updates its local state, but we check compareList for initial render.
    const isInList = isAdded || compareList.some(r => r.id === regulation.id);

    if (isInList) {
        return (
            <div className={styles.container}>
                <span className={styles.statusText}>已選擇 ({compareList.length})</span>
                <button
                    onClick={handleToggle}
                    className={`${styles.button} ${styles.cancelButton}`}
                >
                    取消
                </button>
                <button
                    onClick={handleCompare}
                    disabled={compareList.length < 2}
                    className={`${styles.button} ${compareList.length >= 2 ? styles.compareButton : styles.compareButtonDisabled}`}
                >
                    去比較 ({compareList.length})
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleToggle}
            className={`${styles.button} ${styles.addButton}`}
        >
            加入比較
        </button>
    );
}

export { compareList };
