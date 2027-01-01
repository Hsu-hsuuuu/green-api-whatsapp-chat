# Компоненты React

Корневой `App` остаётся в `src/App.tsx` со стрелочной функцией и `export default App`. Для остальных компонентов используем именованные экспорты.

## Расположение компонентов

- В `src/components/ui/Name/` храним переиспользуемые элементы интерфейса без привязки к конкретному экрану или бизнес-логике. Примеры — `Button`, `TextField`, `Skeleton`. Импортируем из папки элемента, например `@/components/ui/Button`.
- В `src/components/Name/` храним составные блоки приложения, например `ConnectionForm`, `Content` и `ChatHeader`. Страницы и их компоновку оставляем за пределами `ui/`.

В папке компонента храним `Name.tsx`, `Name.styled.tsx`, тест `__tests__/Name.test.tsx` и `index.ts` с реэкспортом компонента. Файлы добавляем по мере необходимости. Приватные подкомпоненты оставляем рядом с родителем.

```tsx
import type { FC } from 'react';

import { Container } from './ChatHeader.styled';

interface IChatHeader {
  title: string;
  onClose: () => void;
}

export const ChatHeader: FC<IChatHeader> = ({ title, onClose }) => {
  return (
    <Container>
      <h2>{title}</h2>
      <button type="button" onClick={onClose}>
        Закрыть
      </button>
    </Container>
  );
};
```

В `index.ts` пишем `export { ChatHeader } from './ChatHeader';`. Для импорта из других модулей используем `@/components/ChatHeader`. Локальные импорты оставляем относительными. Обработчики в пропсах называем `onClose`, внутри компонента — `handleClose`. Для компонентов без пропсов не создаём пустые интерфейсы.

## Стили

Используем styled-components. Корневой ThemeProvider получает типизированную тему из `src/styles/theme.ts`. Общие правила задаём через createGlobalStyle в `src/styles/GlobalStyle.ts`. Локальные стили экспортируем из соседнего файла, например `ChatHeader.styled.tsx`.

```tsx
import styled from 'styled-components';

export const Container = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme }) => theme.colors.surface};
`;
```

Для параметров, влияющих только на стили, используем transient props с префиксом `$`, например `$isActive` и `$isOutgoing`. Они не передаются в DOM.

## Эффекты

Используем `useEffect` только для необходимой синхронизации с внешней системой, например для подписки на уведомления. Действия пользователя обрабатываем в обработчиках событий, производные значения вычисляем при рендере. Для подписок и таймеров предусматриваем очистку.

## Формы и иконки

Состояние формы и отправку ведёт Formik. Начальные значения храним в `initialValues.ts`, правила Yup — в `validationSchema.ts` рядом с формой. Проверяемые значения нормализуем перед передачей обработчику. Компоненты из `ui/` получают стандартные свойства поля и текст ошибки.

Для заголовков, абзацев и форм используем именованные компоненты на основе `styled.h1`, `styled.p` и `styled.form`. Сохраняем семантику разметки. SVG-иконки оформляем как компоненты с `SVGProps<SVGSVGElement>` в `src/assets/icons/` и экспортируем через `index.ts`.

## Тесты

Для компонентов и модулей используем соседнюю папку `__tests__`. Например, `ChatList.tsx` → `__tests__/ChatList.test.tsx`, `utils.ts` → `__tests__/utils.test.ts`. Корневой тест приложения находится в `src/App.test.tsx`.

Во всём проекте названия всех тестов и групп пишем на английском языке. Правило распространяется на существующие и новые тесты всех видов, включая модульные, компонентные, интеграционные и E2E, независимо от фреймворка и расположения файла. Текст интерфейса в проверках сохраняем на языке приложения.

В Vitest группируем сценарии компонента или функции через `describe`. Внутри каждый `it` описывает одно ожидаемое поведение. Для компонентов используем React Testing Library, для сетевых запросов — MSW с вымышленными данными.

```tsx
import { describe, expect, it } from 'vitest';

import { render } from '@/test/utils';

import { Content } from '../Content';

describe('Content', () => {
  it('renders the provided title', () => {
    const { getByRole } = render(<Content title="Чаты" />);

    expect(getByRole('heading', { name: 'Чаты' })).toBeTruthy();
  });
});
```
