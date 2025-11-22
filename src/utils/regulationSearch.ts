import REGULATIONS_DATA from '@/data/regulations.json';

export interface Regulation {
    id: number;
    title: string;
    content: string;
    category: string;
    lastUpdated: string;
    article?: string;
}

const ALL_REGULATIONS: Regulation[] = REGULATIONS_DATA as Regulation[];

/**
 * 模擬法規搜尋功能，從靜態 JSON 資料中過濾法規。
 * @param query 使用者輸入的搜尋關鍵字。
 * @returns 包含 title 或 content 符合關鍵字的法規陣列。
 */
export function findRegulations(query: string): Regulation[] {
    if (!query) return [];

    const lowerCaseQuery = query.toLowerCase();

    // 搜尋 ALL_REGULATIONS 陣列
    return ALL_REGULATIONS.filter(reg =>
        reg.title.toLowerCase().includes(lowerCaseQuery) ||
        reg.content.toLowerCase().includes(lowerCaseQuery)
    );
}

export function getRegulationById(id: number): Regulation | undefined {
    return ALL_REGULATIONS.find(reg => reg.id === id);
}

export function getRegulationsByIds(ids: number[]): Regulation[] {
    return ALL_REGULATIONS.filter(reg => ids.includes(reg.id));
}
