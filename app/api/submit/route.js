import { getConnection } from '@/lib/db';

export async function POST(req) {
  try {
    const body = await req.json();
    const { nama, nik, alasan } = body;

    const conn = await getConnection();
    await conn.execute(
      "INSERT INTO blokir (nama, nik, alasan) VALUES (?, ?, ?)",
      [nama, nik, alasan]
    );
    await conn.end();

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ success: false, error: error.message });
  }
}
