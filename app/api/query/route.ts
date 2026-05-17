import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request: Request) {
    try {
        if (process.env.ALLOW_SQL_QUERY !== 'true') {
            return NextResponse.json(
                { error: 'Query endpoint is disabled' },
                { status: 403 }
            );
        }

        const { query } = await request.json();

        if (!query) {
            return NextResponse.json(
                { error: 'Query is required' },
                { status: 400 }
            );
        }

        const result = await pool.query(query);

        return NextResponse.json(result.rows);
    } catch (error) {
        console.error('Error executing query:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'An error occurred' },
            { status: 500 }
        );
    }
} 