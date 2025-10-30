import React, { useState } from 'react';

export default function SubmitEntry({ challengeId }: { challengeId: string }) {
  const [text, setText] = useState('');
  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Your submission" />
      <button onClick={() => alert(Submitted to  (placeholder)) }>Submit</button>
    </div>
  );
}
