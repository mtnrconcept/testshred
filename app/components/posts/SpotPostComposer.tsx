import React, { useState } from 'react';

export default function SpotPostComposer({ spotId }: { spotId: string }) {
  const [text, setText] = useState('');
  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share your session" />
      <button onClick={() => alert(Posted for spot  (placeholder)) }>Post</button>
    </div>
  );
}
