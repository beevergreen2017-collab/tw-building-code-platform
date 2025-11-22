import { Regulation } from './regulationSearch';

export interface AnalysisResult {
    summary: string;
    differences: string[];
    commonalities: string[];
}

export async function analyzeRegulations(regulations: Regulation[]): Promise<AnalysisResult> {
    const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ regulations }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Analysis failed');
    }

    return response.json();
}
