// --- src/app/api/search/route.ts ---

import { NextResponse } from 'next/server';
// 導入我們已經實作並統一資料源的 findRegulations 函數
import { findRegulations } from '@/utils/regulationSearch'; 

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    // 檢查是否有查詢關鍵字
    if (!query) {
        // 如果沒有關鍵字，返回空列表，因為前端搜尋頁面已經處理了法規列表
        return NextResponse.json([]); 
    }

    // 使用已修改的 findRegulations 函數進行搜尋 (它會讀取 regulations.json)
    const filtered = findRegulations(query);

    return NextResponse.json(filtered);
}