import { Card } from '../shared/Card';
import { defineElement } from '../shared/defineElement';

// Виджет 1: простейший, но с параметром.
// В Liferay можно поставить <kai-hello name="Главная страница"></kai-hello>
// и <kai-hello name="Новости"></kai-hello> — один виджет, разные атрибуты.
const Hello = ({ name = 'мир' }: { name?: string }) => (
  <Card title={`Привет, ${name}!`}>
    Это виджет <code>kai-hello</code> из бандла <code>hello.js</code>. Атрибут{' '}
    <code>name</code> задаётся прямо в Liferay.
  </Card>
);

defineElement('kai-hello', Hello);
