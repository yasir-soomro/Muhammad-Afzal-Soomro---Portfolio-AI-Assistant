import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 });
    }

    // Verify it is an image
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files are accepted' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save exact binary bytes to public/developer-portrait.jpg
    const publicDir = path.join(process.cwd(), 'public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    const targetPath = path.join(publicDir, 'developer-portrait.jpg');
    fs.writeFileSync(targetPath, buffer);

    return NextResponse.json({
      success: true,
      timestamp: Date.now(),
      message: 'Original portrait uploaded and updated successfully',
    });
  } catch (err: unknown) {
    console.error('[Upload Avatar Error]:', err);
    return NextResponse.json(
      { error: 'Failed to save uploaded portrait file on server' },
      { status: 500 }
    );
  }
}
