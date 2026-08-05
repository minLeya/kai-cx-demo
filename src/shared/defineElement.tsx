import type { ComponentType } from 'react';
import { createRoot, type Root } from 'react-dom/client';

/**
 * Оборачивает React-компонент в custom element.
 * Все HTML-атрибуты тега передаются компоненту как props (строки).
 *
 * defineElement('kai-hello', Hello) →
 * <kai-hello name="КАИ"></kai-hello> отрендерит <Hello name="КАИ" />
 */
export function defineElement(tag: string, Component: ComponentType<Record<string, string>>) {
  if (customElements.get(tag)) return; // повторный деплой не должен падать

  class ReactElement extends HTMLElement {
    private root: Root | null = null;

    connectedCallback() {
      const props: Record<string, string> = {};
      for (const attr of this.getAttributeNames()) {
        props[attr] = this.getAttribute(attr) ?? '';
      }
      this.root = createRoot(this);
      this.root.render(<Component {...props} />);
    }

    disconnectedCallback() {
      this.root?.unmount();
      this.root = null;
    }
  }

  customElements.define(tag, ReactElement);
}
