import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/data/db.json');

// Helper to read DB
function readDb() {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
}

// Helper to write DB
function writeDb(data: any) {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export async function GET() {
    try {
        const data = readDb();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { type, item } = body; // type: 'certifications' | 'hallOfFame'

        if (!type || !item) {
            return NextResponse.json({ error: 'Missing type or item' }, { status: 400 });
        }

        const db = readDb();

        if (!db[type]) {
            return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
        }

        // Generate ID
        const newItem = {
            id: Date.now(),
            ...item
        };

        db[type].push(newItem);
        writeDb(db);

        return NextResponse.json({ success: true, item: newItem });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const id = searchParams.get('id');

        if (!type || !id) {
            return NextResponse.json({ error: 'Missing type or id' }, { status: 400 });
        }

        const db = readDb();
        if (!db[type]) {
            return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
        }

        db[type] = db[type].filter((item: any) => item.id.toString() !== id.toString());
        writeDb(db);

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
    }
}
