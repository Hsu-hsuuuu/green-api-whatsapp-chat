# Компоненты React

Корневой `App` остаётся в `src/App.tsx` со стрелочной функцией и `export default App`. Для остальных компонентов используем именованные экспорты.

Компонент со своими стилями размещаем в `src/components/Name/`. Рядом храним `Name.tsx`, `Name.module.css`, тест `Name.test.tsx` и `index.ts` с реэкспортом компонента. Файлы добавляем по мере необходимости. Приватные подкомпоненты оставляем рядом с родителем.

```tsx
import type { FC } from 'react';

import styles from './ChatHeader.module.css';

interface IChatHeader {
  title: string;
  onClose: () => void;
}

export const ChatHeader: FC<IChatHeader> = ({ title, onClose }) => {
  return (
    <header className={styles.header}>
      <h2>{title}</h2>
      <button type="button" onClick={onClose}>
        Закрыть
      </button>
    </header>
  );
};
```

В `index.ts` пишем `export { ChatHeader } from './ChatHeader';`. Для импорта из других модулей используем `@/components/ChatHeader`. Локальные импорты оставляем относительными. Обработчики в пропсах называем `onClose`, внутри компонента — `handleClose`. Для компонентов без пропсов не создаём пустые интерфейсы.

## Тесты

Файл теста лежит рядом с исходником и сохраняет регистр имени. Например, `content.tsx` → `content.test.tsx`, `ChatHeader.tsx` → `ChatHeader.test.tsx`, `normalizePhone.ts` → `normalizePhone.test.ts`.

В Vitest группируем сценарии компонента или функции через `describe`. Внутри каждый `it` описывает одно ожидаемое поведение. Для компонентов используем React Testing Library, для сетевых запросов — MSW с вымышленными данными.

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Content } from './content';

describe('Content', () => {
  it('показывает переданный заголовок', () => {
    render(<Content title="Чаты" />);
    expect(screen.getByRole('heading', { name: 'Чаты' })).toBeTruthy();
  });
});
```
