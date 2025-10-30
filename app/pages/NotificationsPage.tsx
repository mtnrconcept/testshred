import React, { useState } from 'react';

export default function NotificationsPage() {
  const [prefs, setPrefs] = useState({ mentions: true, messages: true, challenges: true });
  return (
    <div>
      <h2>Notifications</h2>
      <label><input type="checkbox" checked={prefs.mentions} onChange={(e) => setPrefs({ ...prefs, mentions: e.target.checked })}/> Mentions</label>
      <label><input type="checkbox" checked={prefs.messages} onChange={(e) => setPrefs({ ...prefs, messages: e.target.checked })}/> Messages</label>
      <label><input type="checkbox" checked={prefs.challenges} onChange={(e) => setPrefs({ ...prefs, challenges: e.target.checked })}/> Challenges</label>
      <div>Preferences saved (placeholder)</div>
    </div>
  );
}
