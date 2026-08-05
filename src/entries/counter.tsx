import { useState } from 'react';
import { Card } from '../shared/Card';
import { defineElement } from '../shared/defineElement';

// Виджет 2: с состоянием — доказывает, что это полноценный React,
// а не статичная вставка.
const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <Card title="Счётчик">
      <p style={{ margin: '0 0 12px' }}>
        Виджет <code>kai-counter</code> из бандла <code>counter.js</code>.
      </p>
      <button
        onClick={() => setCount((c) => c + 1)}
        style={{
          padding: '8px 16px',
          borderRadius: 8,
          border: 'none',
          background: '#003366',
          color: '#fff',
          cursor: 'pointer',
          fontSize: 14,
        }}
      >
        Нажато: {count}
      </button>
    </Card>
  );
};

defineElement('kai-counter', Counter);
