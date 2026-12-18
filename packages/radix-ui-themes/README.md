[![Radix Themes Logo](https://radix-ui.com/social/themes.png)](https://radix-ui.com/themes)

# Radix Themes

**An open-source component library optimized for fast development, easy maintenance, and accessibility.**

---

## Documentation

For full documentation, visit [radix-ui.com/themes/docs](https://radix-ui.com/themes/docs).

## Breadcrumbs & Customizer

`@radix-ui/themes` exports `Breadcrumbs` (`Root`, `List`, `Item`, `Link`, `Separator`, `Ellipsis`) and `BreadcrumbsCustomizer`:

```tsx
import { Breadcrumbs, BreadcrumbsCustomizer } from '@radix-ui/themes';

<Breadcrumbs.Root
  variant="surface"
  separator="chevron"
  collapse={{ initial: 'middle', sm: 'none' }}
  items={[
    { label: 'Home', href: '/' },
    { label: 'Library', href: '/library' },
    { label: 'Navigation', href: '/library/navigation' },
    { label: 'Breadcrumbs' },
  ]}
/>;
```

- [BREADCRUMBS.md](./src/components/BREADCRUMBS.md) & [Breadcrumbs Playground README](<../../apps/playground/app/(themeable)/sink/breadcrumbs/README.md>)

## Releases

For changelog, visit [radix-ui.com/themes/docs/overview/releases](https://radix-ui.com/themes/docs/overview/releases).

## Authors

- Benoît Grélard ([@benoitgrelard](https://twitter.com/benoitgrelard))
- Vlad Moroz ([@vladyslavmoroz](https://twitter.com/vladyslavmoroz))
- Andy Hook ([@Andy_Hook](https://twitter.com/Andy_Hook))
- Lucas Motta ([@elmotta](https://twitter.com/elmotta))

---

## Community

See our [contribution guidelines](../../.github/CONTRIBUTING.md) for information on local development and creating a pull request.

- [Github Discussions](https://github.com/radix-ui/themes/discussions) - Ask questions and get answers from other community members.
- [Discord](https://discord.com/invite/7Xb99uG) - To get involved with the Radix community, ask questions and share tips.
- [Twitter](https://twitter.com/radix_ui) - To receive updates, announcements, blog posts, and general Radix tips.

## License

Licensed under the MIT License, Copyright © 2023-present [WorkOS](https://workos.com).

See [LICENSE](./LICENSE) for more information.
