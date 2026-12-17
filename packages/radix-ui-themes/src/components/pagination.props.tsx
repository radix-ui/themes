import { asChildPropDef } from '../props/as-child.prop.js';
import { accentColorPropDef } from '../props/color.prop.js';
import { gapPropDefs } from '../props/gap.props.js';
import { highContrastPropDef } from '../props/high-contrast.prop.js';
import { radiusPropDef } from '../props/radius.prop.js';
import { flexPropDefs } from './flex.props.js';

import type { PropDef } from '../props/prop-def.js';

const sizes = ['1', '2', '3', '4'] as const;
const variants = ['classic', 'solid', 'soft', 'surface', 'outline', 'ghost'] as const;
const activeVariants = ['classic', 'solid', 'soft', 'surface', 'outline'] as const;
const layouts = ['full', 'compact'] as const;

const paginationRootPropDefs = {
  size: { type: 'enum', className: 'rt-r-size', values: sizes, default: '2', responsive: true },
  variant: { type: 'enum', className: 'rt-variant', values: variants, default: 'surface' },
  activeVariant: { type: 'enum', values: activeVariants, default: 'solid' },
  layout: {
    type: 'enum',
    className: 'rt-r-layout',
    values: layouts,
    default: 'full',
    responsive: true,
  },
  attached: { type: 'boolean', className: 'rt-attached', default: false },
  disabled: { type: 'boolean', default: false },
  ...accentColorPropDef,
  ...highContrastPropDef,
  ...radiusPropDef,
  align: { ...flexPropDefs.align, default: 'center' },
  justify: { ...flexPropDefs.justify, default: 'start' },
  wrap: { ...flexPropDefs.wrap, default: 'wrap' },
  gap: { ...gapPropDefs.gap, default: '2' },
} satisfies {
  size: PropDef<(typeof sizes)[number]>;
  variant: PropDef<(typeof variants)[number]>;
  activeVariant: PropDef<(typeof activeVariants)[number]>;
  layout: PropDef<(typeof layouts)[number]>;
  attached: PropDef<boolean>;
  disabled: PropDef<boolean>;
  align: PropDef<(typeof flexPropDefs.align.values)[number]>;
  justify: PropDef<(typeof flexPropDefs.justify.values)[number]>;
  wrap: PropDef<(typeof flexPropDefs.wrap.values)[number]>;
  gap: PropDef<(typeof gapPropDefs.gap.values)[number]>;
};

const paginationItemPropDefs = {
  ...asChildPropDef,
  size: { type: 'enum', className: 'rt-r-size', values: sizes, responsive: true },
  variant: { type: 'enum', className: 'rt-variant', values: variants },
  ...accentColorPropDef,
  ...highContrastPropDef,
  ...radiusPropDef,
  active: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
} satisfies {
  size: PropDef<(typeof sizes)[number]>;
  variant: PropDef<(typeof variants)[number]>;
  active: PropDef<boolean>;
  disabled: PropDef<boolean>;
};

const paginationNavButtonPropDefs = {
  ...asChildPropDef,
  size: { type: 'enum', className: 'rt-r-size', values: sizes, responsive: true },
  variant: { type: 'enum', className: 'rt-variant', values: variants },
  ...accentColorPropDef,
  ...highContrastPropDef,
  ...radiusPropDef,
  disabled: { type: 'boolean', default: false },
} satisfies {
  size: PropDef<(typeof sizes)[number]>;
  variant: PropDef<(typeof variants)[number]>;
  disabled: PropDef<boolean>;
};

export { paginationRootPropDefs, paginationItemPropDefs, paginationNavButtonPropDefs };
