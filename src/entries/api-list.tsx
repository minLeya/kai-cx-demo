import { useEffect, useState } from 'react';
import { Card } from '../shared/Card';
import { defineElement } from '../shared/defineElement';

// Виджет 3: ходит в Objects API — как твои новости и организации.
// Эндпоинт задаётся атрибутом, поэтому один и тот же виджет
// может показывать и newses, и educationalunits:
//   <kai-api-list endpoint="/o/c/newses/"></kai-api-list>
//   <kai-api-list endpoint="/o/c/educationalunits/"></kai-api-list>
interface Item {
  id: number;
  name?: string;
  title?: string;
}

const ApiList = ({ endpoint = '/o/c/newses/' }: { endpoint?: string }) => {
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${endpoint}?pageSize=5`, { headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setItems(data.items ?? []))
      .catch((err) => setError(err.message));
  }, [endpoint]);

  return (
    <Card title={`Данные из ${endpoint}`}>
      {error && <p style={{ color: '#b00020', margin: 0 }}>Ошибка: {error}</p>}
      {!error && !items && <p style={{ margin: 0 }}>Загрузка…</p>}
      {items && items.length === 0 && <p style={{ margin: 0 }}>Записей нет.</p>}
      {items && items.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {items.map((item) => (
            <li key={item.id}>{item.name ?? item.title ?? `Запись #${item.id}`}</li>
          ))}
        </ul>
      )}
    </Card>
  );
};

defineElement('kai-api-list', ApiList);
