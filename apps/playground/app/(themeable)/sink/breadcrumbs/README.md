# Breadcrumbs Component & Playground Guide

Complete usage guide for the `Breadcrumbs` and `BreadcrumbsCustomizer` components integrated into `@radix-ui/themes` and showcased in this folder.

## Playground Routes

- **Kitchen Sink Main Page:** `http://localhost:3000/sink`
- **Sink Menu Page:** `http://localhost:3000/sink/breadcrumbs` (listed under **Breadcrumbs** in the `/sink` sidebar / Toggle navigation menu)
- **Standalone Page:** `http://localhost:3000/breadcrumbs`

---

## Quick Start

### 1. Declarative `items` Usage

```tsx
import { Breadcrumbs } from '@radix-ui/themes';

export function Example() {
  return (
    <Breadcrumbs.Root
      items={[
        { label: 'Home', href: '/' },
        { label: 'Components', href: '/components' },
        { label: 'Navigation', href: '/components/navigation' },
        { label: 'Breadcrumbs' },
      ]}
    />
  );
}
```

### 2. Composable `asChild` Links (Next.js / React Router)

```tsx
import NextLink from 'next/link';
import { HomeIcon } from '@radix-ui/react-icons';
import { Breadcrumbs } from '@radix-ui/themes';

export function ComposableExample() {
  return (
    <Breadcrumbs.Root variant="surface" radius="full" separator="slash" color="teal">
      <Breadcrumbs.List>
        <Breadcrumbs.Item icon={<HomeIcon />}>
          <Breadcrumbs.Link asChild>
            <NextLink href="/">Home</NextLink>
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Item>
          <Breadcrumbs.Link asChild>
            <NextLink href="/docs">Docs</NextLink>
          </Breadcrumbs.Link>
        </Breadcrumbs.Item>
        <Breadcrumbs.Item current>Breadcrumbs</Breadcrumbs.Item>
      </Breadcrumbs.List>
    </Breadcrumbs.Root>
  );
}
```

### 3. Using the Reusable `BreadcrumbsCustomizer` Component

```tsx
import { BreadcrumbsCustomizer } from '@radix-ui/themes';

export function CustomizerDemo() {
  return <BreadcrumbsCustomizer />;
}
```

---

## Responsive Collapse, Ellipsis & Overflow

- **Responsive middle collapse:** Collapse middle items on narrow viewports while keeping the first and last items visible:

```tsx
<Breadcrumbs.Root
  collapse={{ initial: 'middle', sm: 'none' }}
  itemsBeforeCollapse={1}
  itemsAfterCollapse={2}
  ellipsisMode="menu" // 'menu' opens a DropdownMenu of hidden levels; 'expand' reveals inline
  items={items}
/>
```

- **Hard item limit (`maxItems`):** Collapse whenever total items exceed `maxItems`:

```tsx
<Breadcrumbs.Root maxItems={4} itemsBeforeCollapse={1} itemsAfterCollapse={2} items={items} />
```

- **Responsive size, wrap & truncation:**

```tsx
<Breadcrumbs.Root
  size={{ initial: '1', sm: '2', md: '3' }}
  wrap={{ initial: 'scroll', md: 'wrap' }}
  truncate
  maxItemWidth="140px"
  items={items}
/>
```

---

## Style, UI & Color Customization

### Variants & Separators

- **Variants (`variant`):** `'plain'` | `'soft'` | `'surface'` | `'outline'` | `'bar'`
- **Separators (`separator`):** `'chevron'` | `'slash'` | `'arrow'` | `'dot'` | any custom `ReactNode` (e.g. `<CaretRightIcon />`)
- **Underline (`underline`):** `'auto'` | `'always'` | `'hover'` | `'none'`

### Custom Hex Colors & `style` CSS Variables

Pass any Radix accent color (`'violet'`, `'teal'`, etc.) or hex code directly via props or `style`:

```tsx
<Breadcrumbs.Root
  variant="outline"
  radius="full"
  color="#6366f1"
  textColor="#a5b4fc"
  activeTextColor="#ffffff"
  borderColor="#4f46e5"
  separatorColor="#818cf8"
  items={items}
/>
```

Or via CSS custom properties in `style`:

- `--breadcrumbs-custom-color`
- `--breadcrumbs-text-color`
- `--breadcrumbs-active-text-color`
- `--breadcrumbs-border-color`
- `--breadcrumbs-separator-color`
- `--breadcrumbs-item-max-width`

### Slot-Level `classNames` and `styles`

Customize internal slots (`root`, `list`, `item`, `link`, `current`, `separator`, `ellipsis`) directly on `Breadcrumbs.Root`.

---

## Accessibility

- Semantic `<nav aria-label="Breadcrumbs">` landmark containing an `<ol>` list of `<li>` items.
- Active/current page sets `aria-current="page"`.
- Separators are marked `aria-hidden="true"` so screen readers do not announce decorative dividers.
- Collapsible ellipsis button includes an accessible `aria-label` and opens an accessible Radix `DropdownMenu`.
- Supports `:focus-visible` outlines, RTL chevron mirroring (`:dir(rtl)`), and `@media (forced-colors: active)`.
