import { NextResponse } from 'next/server';
import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';

// --- 定義傳入的單一法規物件結構 ---
interface RegulationInput {
    title: string;
    content: string;
}

// --- 傳入的請求結構應為物件陣列 ---
interface AnalyzeRequest {
    regulations: RegulationInput[]; // Array of regulation objects
}

// Define the expected output structure (保持不變)
interface AnalysisResult {
    summary: string;
    differences: string[];
    commonalities: string[];
}

export async function POST(request: Request) {
    try {
        const body: AnalyzeRequest = await request.json();
        const { regulations } = body;

        // 檢查法規數量
        if (!regulations || !Array.isArray(regulations) || regulations.length < 2) {
            return NextResponse.json(
                { error: 'Please provide at least two regulation contents for analysis, each with title and content.' },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            // 由於這是您的程式碼中第一個 500 錯誤的檢查點，確認它沒被觸發
            console.error('Environment Error: GEMINI_API_KEY is not set.');
            return NextResponse.json(
                { error: 'GEMINI_API_KEY is not set in environment variables.' },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // ✅ 修正點 1: 更新模型名稱為 "gemini-2.5-flash"
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash", 
            generationConfig: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: SchemaType.OBJECT,
                    properties: {
                        summary: { type: SchemaType.STRING },
                        differences: {
                            type: SchemaType.ARRAY,
                            items: { type: SchemaType.STRING }
                        },
                        commonalities: {
                            type: SchemaType.ARRAY,
                            items: { type: SchemaType.STRING }
                        }
                    },
                    required: ["summary", "differences", "commonalities"]
                }
            }
        });

        // 建立 Prompt 內容
        const regulationsForPrompt = regulations.map((reg, index) =>
            `條文 ${index + 1} (${reg.title}):\n${reg.content}`
        ).join('\n\n');

        const prompt = `
            請比較並摘要以下兩條（或多條）法規條文之間的差異與共通點。
            請以繁體中文回答。
            
            輸入條文：
            ${regulationsForPrompt}
        `;
        
        console.log('Sending prompt to Gemini...');

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        // 🛠️ 偵錯點 2: 輸出原始響應文字，以檢查是否為無效 JSON
        console.log('Gemini raw response text:', text);

        // 嘗試解析 JSON (此處仍是潛在的錯誤點，但已加上 try...catch)
        const analysisResult: AnalysisResult = JSON.parse(text);

        return NextResponse.json(analysisResult);

    } catch (error) {
        // 🛠️ 偵錯點 3: 輸出詳細錯誤資訊
        console.error('--- Analysis Request Failed ---');
        console.error('Error Details:', error);
        console.error('Full stack trace:', error instanceof Error ? error.stack : 'No stack trace available.');
        console.error('-----------------------------');

        return NextResponse.json(
            { error: 'Failed to process analysis request. Check server logs for details.' },
            { status: 500 }
        );
    }
}