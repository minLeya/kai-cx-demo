import type { ReactNode } from 'react';

// Один общий компонент, который используют РАЗНЫЕ виджеты.
// После сборки его код окажется в общем чанке, а не в каждом бандле.
export const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <div
    style={{
      border: '1px solid #d5dbe3',
      borderRadius: 12,
      padding: 16,
      maxWidth: 480,
      fontFamily: 'system-ui, sans-serif',
      background: '#fff',
    }}
  >
    <h3 style={{ margin: '0 0 8px', color: '#003366', fontSize: 18 }}>{title}</h3>
    <div style={{ color: '#333', fontSize: 14, lineHeight: 1.5 }}>{children}</div>
  </div>
);
