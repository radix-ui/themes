import { asChildPropDef } from '../props/as-child.prop.js';
import { accentColorPropDef } from '../props/color.prop.js';
import { gapPropDefs } from '../props/gap.props.js';
import { highContrastPropDef } from '../props/high-contrast.prop.js';
import { radiusPropDef } from '../props/radius.prop.js';
import { truncatePropDef } from '../props/truncate.prop.js';
import { weightPropDef } from '../props/weight.prop.js';

import type { PropDef } from '../props/prop-def.js';

const sizes = ['1', '2', '3', '4'] as const;
const variants = ['plain', 'soft', 'surface', 'outline', 'bar'] as const;
const underlineValues = ['auto', 'always', 'hover', 'none'] as const;
const collapseModes = ['none', 'middle'] as const;
const wrapModes = ['wrap', 'nowrap', 'scroll'] as const;
const separatorPresets = ['chevron', 'slash', 'arrow', 'dot'] as const;

const breadcrumbsRootPropDefs = {
  size: { type: 'enum', className: 'rt-r-size', values: sizes, default: '2', responsive: true },
  variant: { type: 'enum', className: 'rt-variant', values: variants, default: 'plain' },
  underline: {
    type: 'enum',
    className: 'rt-underline',
    values: underlineValues,
    default: 'auto',
  },
  collapse: {
    type: 'enum',
    className: 'rt-r-collapse',
    values: collapseModes,
    default: 'none',
    responsive: true,
  },
  wrap: {
    type: 'enum',
    className: 'rt-r-bc-wrap',
    values: wrapModes,
    default: 'wrap',
    responsive: true,
  },
  ...accentColorPropDef,
  ...highContrastPropDef,
  ...radiusPropDef,
  ...weightPropDef,
  gap: { ...gapPropDefs.gap },
} satisfies {
  size: PropDef<(typeof sizes)[number]>;
  variant: PropDef<(typeof variants)[number]>;
  underline: PropDef<(typeof underlineValues)[number]>;
  collapse: PropDef<(typeof collapseModes)[number]>;
  wrap: PropDef<(typeof wrapModes)[number]>;
  gap: PropDef<(typeof gapPropDefs.gap.values)[number]>;
};

const breadcrumbsItemPropDefs = {
  ...asChildPropDef,
  ...accentColorPropDef,
  ...highContrastPropDef,
  ...radiusPropDef,
  ...truncatePropDef,
  current: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
} satisfies {
  current: PropDef<boolean>;
  disabled: PropDef<boolean>;
};

const breadcrumbsLinkPropDefs = {
  ...asChildPropDef,
  ...accentColorPropDef,
  ...highContrastPropDef,
  ...weightPropDef,
  ...truncatePropDef,
  underline: { type: 'enum', className: 'rt-underline', values: underlineValues },
  current: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
} satisfies {
  underline: PropDef<(typeof underlineValues)[number]>;
  current: PropDef<boolean>;
  disabled: PropDef<boolean>;
};

export {
  breadcrumbsRootPropDefs,
  breadcrumbsItemPropDefs,
  breadcrumbsLinkPropDefs,
  separatorPresets,
};
