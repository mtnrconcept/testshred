import React, { useState } from 'react';
import { uploadMedia } from '../../services/mediaUpload';

export default function CreateSpotForm() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label>Title <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      <button
        onClick={async () => {
          if (file) await uploadMedia(file, { onProgress: setProgress });
          alert('Created (placeholder)');
        }}
      >Create</button>
      {progress > 0 && <div>Upload: {progress}%</div>}
    </form>
  );
}
