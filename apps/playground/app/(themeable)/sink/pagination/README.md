# Pagination Component & Playground Guide

Complete usage guide for the `Pagination` and `PaginationCustomizer` components integrated into `@radix-ui/themes` and showcased in this folder.

## Playground Routes

- **Kitchen Sink Main Page:** `http://localhost:3000/sink` (rendered alongside all other Radix Themes components)
- **Sink Menu Page:** `http://localhost:3000/sink/pagination` (listed under **Pagination** in the `/sink` sidebar navigation)
- **Standalone Page:** `http://localhost:3000/pagination`

---

## Quick Start

### 1. Batteries-Included Usage

```tsx
import { useState } from 'react';
import { Pagination } from '@radix-ui/themes';

export function Example() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <Pagination.Root
      page={page}
      onPageChange={setPage}
      totalItems={240}
      pageSize={pageSize}
      onPageSizeChange={setPageSize}
      showFirstLast
      showSummary
      showPageSize
      showJumpTo
      justify="between"
    />
  );
}
```

### 2. Using the Reusable `PaginationCustomizer` Component

`PaginationCustomizer` can be embedded directly in your app or dev tools to let users interactively configure pagination styles, colors, layout, and copy the generated JSX:

```tsx
import { PaginationCustomizer } from '@radix-ui/themes';

export function CustomizerDemo() {
  return <PaginationCustomizer totalItems={240} initialPage={4} initialPageSize={10} />;
}
```

You can also control `PaginationCustomizer` and pass its generated props to your own `<Pagination.Root>` or data table:

```tsx
import { useState } from 'react';
import { Pagination, PaginationCustomizer, defaultCustomizerConfig } from '@radix-ui/themes';
import type { PaginationCustomizerConfig } from '@radix-ui/themes';

export function ControlledCustomizerDemo() {
  const [config, setConfig] = useState<PaginationCustomizerConfig>(defaultCustomizerConfig);
  const [page, setPage] = useState(1);

  return (
    <PaginationCustomizer config={config} onConfigChange={setConfig}>
      {(paginationProps) => (
        <Pagination.Root page={page} onPageChange={setPage} totalPages={20} {...paginationProps} />
      )}
    </PaginationCustomizer>
  );
}
```

---

## Responsive Usage

`Pagination.Root` supports Radix Themes' responsive prop objects across `size`, `layout`, `align`, `justify`, `wrap`, `gap`, and margin props (`m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`):

```tsx
<Pagination.Root
  defaultPage={1}
  totalPages={25}
  size={{ initial: '1', sm: '2', md: '3' }}
  layout={{ initial: 'compact', sm: 'full' }}
  justify={{ initial: 'center', sm: 'between' }}
  showSummary
/>
```

- `layout="compact"` collapses numbered page buttons into a compact `Page X of Y` indicator between `Previous` / `Next` (great for narrow mobile viewports).
- `layout="full"` displays numbered pages with smart ellipsis calculation.

---

## Style, UI & Color Customization

### Variants, Accent Colors & Radii

```tsx
<Pagination.Root
  defaultPage={3}
  totalPages={12}
  size="2"
  variant="outline" // 'classic' | 'solid' | 'soft' | 'surface' | 'outline' | 'ghost'
  activeVariant="solid" // 'classic' | 'solid' | 'soft' | 'surface' | 'outline'
  color="teal" // Any Radix accent color ('gray' .. 'sky')
  highContrast
  radius="full" // 'none' | 'small' | 'medium' | 'large' | 'full'
  attached // Joins items into a single connected segmented bar
/>
```

### Slot-Level `classNames` and `styles`

Customize any internal slot without altering existing components:

```tsx
<Pagination.Root
  defaultPage={2}
  totalPages={10}
  classNames={{
    root: 'my-pagination',
    list: 'my-pagination-list',
    item: 'my-pagination-item',
    activeItem: 'my-pagination-active',
    navButton: 'my-pagination-nav',
    ellipsis: 'my-pagination-ellipsis',
    summary: 'my-pagination-summary',
    pageSize: 'my-pagination-pagesize',
    jumpTo: 'my-pagination-jumpto',
  }}
  styles={{
    activeItem: { boxShadow: '0 0 0 2px var(--accent-a6)' },
    navButton: { letterSpacing: '0.02em' },
  }}
/>
```

### CSS Custom Properties

Override pagination tokens on `Pagination.Root` via `style` or CSS:

- `--pagination-custom-color` — Custom hex/CSS accent or active background color (auto-computes high-contrast text when `--pagination-text-color` is omitted)
- `--pagination-text-color` — Optional hex/CSS text color override
- `--pagination-border-color` — Optional hex/CSS border color override
- `--pagination-list-gap` — Gap between items inside `Pagination.List`
- `--pagination-item-radius` — Outer corner radius in `attached` mode
- `--pagination-attached-radius` — Computed attached radius per size/radius

### Custom Hex Colors (`color`, `customColor`, `textColor`, `borderColor`, or `style`)

```tsx
{
  /* Using hex props directly */
}
<Pagination.Root
  defaultPage={3}
  totalPages={12}
  color="#6366f1"
  textColor="#ffffff"
  borderColor="#818cf8"
  variant="outline"
  activeVariant="solid"
/>;

{
  /* Or via style CSS variables */
}
<Pagination.Root
  defaultPage={3}
  totalPages={12}
  style={
    {
      '--pagination-custom-color': '#ec4899',
      '--pagination-text-color': '#fdf2f8',
      '--pagination-border-color': '#db2777',
    } as React.CSSProperties
  }
/>;
```

---

## Composable Subcomponents

Build custom layouts using the compound components:

- `Pagination.Root` — `<nav aria-label="Pagination">` context provider
- `Pagination.List` — `<ul>` list container
- `Pagination.First`, `Pagination.Previous`, `Pagination.Next`, `Pagination.Last` — Navigation buttons (`showLabel` optional)
- `Pagination.Pages` — Renders page numbers, ellipses, and responsive compact indicator (`renderItem` optional)
- `Pagination.Item` — Individual page button (`page`, `active`, `href`, `asChild`, per-item `variant`/`color`/`radius`)
- `Pagination.Ellipsis` — Visual ellipsis separator
- `Pagination.Summary` — Item range or page summary (`children` render function supported)
- `Pagination.PageSize` — Page size selector powered by Radix `Select`
- `Pagination.JumpTo` — Go-to-page numeric form powered by Radix `TextField` and `Button`

### Link / Router Mode (`hrefBuilder` or `asChild`)

```tsx
<Pagination.Root page={currentPage} totalPages={15} hrefBuilder={(page) => `/items?page=${page}`} />
```

### Headless Hook (`usePagination` / `getPaginationRange`)

```tsx
import { Pagination } from '@radix-ui/themes';

const { items, hasPrevious, hasNext } = Pagination.usePagination({
  currentPage: 5,
  totalPages: 20,
  siblingCount: 1,
  boundaryCount: 1,
});
```

---

## Accessibility

- Semantic `<nav aria-label="Pagination">` landmark and `<ul>` / `<li>` list structure.
- Active page sets `aria-current="page"`.
- Native `<button type="button">` elements (or `<a href>` when `hrefBuilder` / `asChild` is used).
- Descriptive `aria-label` on page numbers and icon-only navigation buttons (`First`, `Previous`, `Next`, `Last`).
- Keyboard focus indicator via `:focus-visible` (`var(--focus-8)`), `tabular-nums` alignment, and coarse-pointer minimum touch targets.
