import React, { useState } from 'react';

export default function About() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setMsg('Choose a file first');
    const form = new FormData();
    form.append('image', file);
    try {
      const res = await fetch('/api/about/upload', { method: 'POST', body: form });
      const json = await res.json();
      if (res.ok) setMsg('Uploaded: ' + json.path);
      else setMsg(json.message || 'Upload failed');
    } catch (err) {
      setMsg('Upload error');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>About</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} />
        <button type="submit">Upload</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
