import { NextResponse } from 'next/server';
import { MOCK_REGULATIONS } from '@/data/mockRegulations';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
        return NextResponse.json(MOCK_REGULATIONS);
    }

    const filtered = MOCK_REGULATIONS.filter(reg =>
        reg.content.includes(query) ||
        reg.title.includes(query) ||
        reg.article.includes(query)
    );

    return NextResponse.json(filtered);
}
