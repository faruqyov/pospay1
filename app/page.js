'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ nama: '', nik: '', alasan: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.success) {
      setMessage('Data berhasil dikirim!');
      setForm({ nama: '', nik: '', alasan: '' });
    } else {
      setMessage('Gagal: ' + data.error);
    }
  };

  return (
    <main style={{ padding: 40, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: '#fff', padding: 30, borderRadius: 10, width: 400 }}>
        <h1>Form Pengajuan Blokir</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <input
            type="text"
            placeholder="Nama"
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="NIK"
            value={form.nik}
            onChange={(e) => setForm({ ...form, nik: e.target.value })}
            required
          />
          <textarea
            placeholder="Alasan"
            value={form.alasan}
            onChange={(e) => setForm({ ...form, alasan: e.target.value })}
            required
          />
          <button type="submit">Kirim</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    </main>
  );
}
