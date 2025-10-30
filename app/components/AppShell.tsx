import React from 'react';

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header>
        <h1>SkateConnect</h1>
        <nav>
          <a href="#/">Home</a> | <a href="#/spots">Spots</a> | <a href="#/challenges">Challenges</a> | <a href="#/shop">Shop</a>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
