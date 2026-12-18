'use client';

import * as React from 'react';
import classNames from 'classnames';
import { useControllableState } from 'radix-ui/internal';

import { Badge } from './badge.js';
import { Box } from './box.js';
import * as Breadcrumbs from './breadcrumbs.js';
import { breadcrumbsRootPropDefs, separatorPresets } from './breadcrumbs.props.js';
import { Button } from './button.js';
import { Card } from './card.js';
import { Code } from './code.js';
import { Flex } from './flex.js';
import { Grid } from './grid.js';
import { Heading } from './heading.js';
import * as Select from './select.js';
import { Separator } from './separator.js';
import { Switch } from './switch.js';
import { Text } from './text.js';
import * as TextField from './text-field.js';
import { accentColors } from '../props/color.prop.js';

import type { BreadcrumbItemData, RootProps as BreadcrumbsRootProps } from './breadcrumbs.js';

type BreadcrumbsSize = (typeof breadcrumbsRootPropDefs.size.values)[number];
type BreadcrumbsVariant = (typeof breadcrumbsRootPropDefs.variant.values)[number];
type BreadcrumbsUnderline = (typeof breadcrumbsRootPropDefs.underline.values)[number];
type BreadcrumbsRadius = (typeof breadcrumbsRootPropDefs.radius.values)[number];
type BreadcrumbsColor = (typeof accentColors)[number];
type BreadcrumbsSeparatorPreset = (typeof separatorPresets)[number];

interface BreadcrumbsCustomizerConfig {
  sizeMode: BreadcrumbsSize | 'responsive';
  variant: BreadcrumbsVariant;
  underline: BreadcrumbsUnderline;
  separator: BreadcrumbsSeparatorPreset;
  color: BreadcrumbsColor | 'custom';
  customColor: string;
  textColor: string;
  activeTextColor: string;
  borderColor: string;
  separatorColor: string;
  radius: BreadcrumbsRadius;
  highContrast: boolean;
  collapseMode: 'none' | 'middle' | 'responsive';
  wrapMode: 'wrap' | 'nowrap' | 'scroll';
  ellipsisMode: 'menu' | 'expand';
  maxItems: number | 'unlimited';
  truncate: boolean;
}

const defaultBreadcrumbsCustomizerConfig: BreadcrumbsCustomizerConfig = {
  sizeMode: '2',
  variant: 'plain',
  underline: 'auto',
  separator: 'chevron',
  color: 'violet',
  customColor: '',
  textColor: '',
  activeTextColor: '',
  borderColor: '',
  separatorColor: '',
  radius: 'medium',
  highContrast: false,
  collapseMode: 'responsive',
  wrapMode: 'wrap',
  ellipsisMode: 'menu',
  maxItems: 'unlimited',
  truncate: false,
};

const DEFAULT_SAMPLE_ITEMS: BreadcrumbItemData[] = [
  { id: 'home', label: 'Workspace', href: '#workspace' },
  { id: 'org', label: 'Design Systems', href: '#design-systems' },
  { id: 'lib', label: 'Radix Themes', href: '#radix-themes' },
  { id: 'cat', label: 'Navigation', href: '#navigation' },
  { id: 'curr', label: 'Breadcrumbs' },
];

function normalizeHexForPicker(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed;
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    return (
      '#' +
      trimmed
        .slice(1)
        .split('')
        .map((ch) => ch + ch)
        .join('')
    );
  }
  return fallback;
}

function configToBreadcrumbsProps(
  config: BreadcrumbsCustomizerConfig,
): Partial<BreadcrumbsRootProps> {
  const customHex = config.customColor.trim();
  const textHex = config.textColor.trim();
  const activeHex = config.activeTextColor.trim();
  const borderHex = config.borderColor.trim();
  const sepHex = config.separatorColor.trim();

  return {
    size: config.sizeMode === 'responsive' ? { initial: '1', sm: '2', md: '3' } : config.sizeMode,
    variant: config.variant,
    underline: config.underline,
    separator: config.separator,
    color: config.color === 'custom' ? customHex || 'violet' : config.color,
    customColor: customHex || undefined,
    textColor: textHex || undefined,
    activeTextColor: activeHex || undefined,
    borderColor: borderHex || undefined,
    separatorColor: sepHex || undefined,
    highContrast: config.highContrast,
    radius: config.radius,
    collapse:
      config.collapseMode === 'responsive'
        ? { initial: 'middle', sm: 'none' }
        : config.collapseMode,
    wrap: config.wrapMode,
    ellipsisMode: config.ellipsisMode,
    maxItems: config.maxItems === 'unlimited' ? undefined : config.maxItems,
    truncate: config.truncate,
  };
}

function formatBreadcrumbsJsx(config: BreadcrumbsCustomizerConfig): string {
  const customHex = config.customColor.trim();
  const textHex = config.textColor.trim();
  const activeHex = config.activeTextColor.trim();
  const borderHex = config.borderColor.trim();
  const sepHex = config.separatorColor.trim();

  const lines: string[] = ['<Breadcrumbs.Root'];
  lines.push('  items={items}');
  lines.push(
    config.sizeMode === 'responsive'
      ? "  size={{ initial: '1', sm: '2', md: '3' }}"
      : `  size="${config.sizeMode}"`,
  );
  lines.push(`  variant="${config.variant}"`);
  lines.push(`  separator="${config.separator}"`);
  if (config.underline !== 'auto') lines.push(`  underline="${config.underline}"`);
  if (config.color === 'custom' && customHex) {
    lines.push(`  color="${customHex}"`);
  } else {
    lines.push(`  color="${config.color}"`);
    if (customHex) lines.push(`  customColor="${customHex}"`);
  }
  if (textHex) lines.push(`  textColor="${textHex}"`);
  if (activeHex) lines.push(`  activeTextColor="${activeHex}"`);
  if (borderHex) lines.push(`  borderColor="${borderHex}"`);
  if (sepHex) lines.push(`  separatorColor="${sepHex}"`);
  if (config.highContrast) lines.push('  highContrast');
  lines.push(`  radius="${config.radius}"`);
  lines.push(
    config.collapseMode === 'responsive'
      ? "  collapse={{ initial: 'middle', sm: 'none' }}"
      : `  collapse="${config.collapseMode}"`,
  );
  if (config.maxItems !== 'unlimited') lines.push(`  maxItems={${config.maxItems}}`);
  if (config.ellipsisMode !== 'menu') lines.push(`  ellipsisMode="${config.ellipsisMode}"`);
  if (config.wrapMode !== 'wrap') lines.push(`  wrap="${config.wrapMode}"`);
  if (config.truncate) lines.push('  truncate');
  lines.push('/>');
  return lines.join('\n');
}

interface BreadcrumbsCustomizerProps {
  config?: BreadcrumbsCustomizerConfig;
  defaultConfig?: Partial<BreadcrumbsCustomizerConfig>;
  onConfigChange?: (config: BreadcrumbsCustomizerConfig) => void;
  items?: BreadcrumbItemData[];
  title?: string;
  showPreview?: boolean;
  showCode?: boolean;
  className?: string;
  children?: (
    breadcrumbsProps: Partial<BreadcrumbsRootProps>,
    config: BreadcrumbsCustomizerConfig,
  ) => React.ReactNode;
}

const BreadcrumbsCustomizer: React.FC<BreadcrumbsCustomizerProps> = ({
  config: configProp,
  defaultConfig,
  onConfigChange,
  items = DEFAULT_SAMPLE_ITEMS,
  title = 'Interactive Breadcrumbs Customizer',
  showPreview = true,
  showCode = true,
  className,
  children,
}) => {
  const initialMerged = React.useMemo<BreadcrumbsCustomizerConfig>(
    () => ({ ...defaultBreadcrumbsCustomizerConfig, ...defaultConfig }),
    [defaultConfig],
  );

  const [config = initialMerged, setConfig] = useControllableState<BreadcrumbsCustomizerConfig>({
    prop: configProp,
    defaultProp: initialMerged,
    onChange: onConfigChange,
  });

  const [copied, setCopied] = React.useState(false);

  const updateConfig = React.useCallback(
    <K extends keyof BreadcrumbsCustomizerConfig>(
      key: K,
      value: BreadcrumbsCustomizerConfig[K],
    ) => {
      setConfig((prev = initialMerged) => ({ ...prev, [key]: value }));
    },
    [initialMerged, setConfig],
  );

  const breadcrumbsProps = React.useMemo(() => configToBreadcrumbsProps(config), [config]);
  const codeSnippet = React.useMemo(() => formatBreadcrumbsJsx(config), [config]);

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }, [codeSnippet]);

  const uiBadgeColor: BreadcrumbsColor = config.color === 'custom' ? 'gray' : config.color;

  return (
    <Card size="3" className={classNames('rt-BreadcrumbsCustomizer', className)}>
      <Flex direction="column" gap="5">
        <Flex justify="between" align="center" wrap="wrap" gap="3">
          <Flex align="center" gap="2">
            <Heading size="4">{title}</Heading>
            <Badge color={uiBadgeColor} variant="soft">
              {config.variant} / {config.separator}
            </Badge>
          </Flex>
          <Button
            type="button"
            size="1"
            variant="soft"
            color="gray"
            onClick={() => setConfig(initialMerged)}
          >
            Reset
          </Button>
        </Flex>

        <Grid columns={{ initial: '1', xs: '2', sm: '3', md: '4' }} gap="4">
          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Size
            </Text>
            <Select.Root
              value={config.sizeMode}
              onValueChange={(value) =>
                updateConfig('sizeMode', value as BreadcrumbsCustomizerConfig['sizeMode'])
              }
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="responsive">Responsive (1 → 2 → 3)</Select.Item>
                {breadcrumbsRootPropDefs.size.values.map((s) => (
                  <Select.Item key={s} value={s}>
                    Size {s}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Variant
            </Text>
            <Select.Root
              value={config.variant}
              onValueChange={(value) => updateConfig('variant', value as BreadcrumbsVariant)}
            >
              <Select.Trigger />
              <Select.Content>
                {breadcrumbsRootPropDefs.variant.values.map((v) => (
                  <Select.Item key={v} value={v}>
                    {v}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Separator
            </Text>
            <Select.Root
              value={config.separator}
              onValueChange={(value) =>
                updateConfig('separator', value as BreadcrumbsSeparatorPreset)
              }
            >
              <Select.Trigger />
              <Select.Content>
                {separatorPresets.map((sep) => (
                  <Select.Item key={sep} value={sep}>
                    {sep}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Underline
            </Text>
            <Select.Root
              value={config.underline}
              onValueChange={(value) => updateConfig('underline', value as BreadcrumbsUnderline)}
            >
              <Select.Trigger />
              <Select.Content>
                {breadcrumbsRootPropDefs.underline.values.map((u) => (
                  <Select.Item key={u} value={u}>
                    {u}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Accent Color
            </Text>
            <Select.Root
              value={config.color}
              onValueChange={(value) => {
                const nextColor = value as BreadcrumbsCustomizerConfig['color'];
                setConfig((prev = initialMerged) => ({
                  ...prev,
                  color: nextColor,
                  customColor: nextColor === 'custom' ? prev.customColor || '#6366f1' : '',
                }));
              }}
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="custom">Custom Hex</Select.Item>
                {accentColors.map((c) => (
                  <Select.Item key={c} value={c}>
                    {c}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Radius
            </Text>
            <Select.Root
              value={config.radius}
              onValueChange={(value) => updateConfig('radius', value as BreadcrumbsRadius)}
            >
              <Select.Trigger />
              <Select.Content>
                {breadcrumbsRootPropDefs.radius.values.map((r) => (
                  <Select.Item key={r} value={r}>
                    {r}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Responsive Collapse
            </Text>
            <Select.Root
              value={config.collapseMode}
              onValueChange={(value) =>
                updateConfig('collapseMode', value as BreadcrumbsCustomizerConfig['collapseMode'])
              }
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="responsive">Responsive (middle → full)</Select.Item>
                <Select.Item value="none">None (Always full)</Select.Item>
                <Select.Item value="middle">Middle (Always collapsed)</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Max Items / Ellipsis Mode
            </Text>
            <Flex gap="2">
              <Select.Root
                value={String(config.maxItems)}
                onValueChange={(value) =>
                  updateConfig('maxItems', value === 'unlimited' ? 'unlimited' : Number(value))
                }
              >
                <Select.Trigger />
                <Select.Content>
                  <Select.Item value="unlimited">No limit</Select.Item>
                  <Select.Item value="3">Max 3</Select.Item>
                  <Select.Item value="4">Max 4</Select.Item>
                </Select.Content>
              </Select.Root>
              <Select.Root
                value={config.ellipsisMode}
                onValueChange={(value) => updateConfig('ellipsisMode', value as 'menu' | 'expand')}
              >
                <Select.Trigger />
                <Select.Content>
                  <Select.Item value="menu">Menu</Select.Item>
                  <Select.Item value="expand">Expand</Select.Item>
                </Select.Content>
              </Select.Root>
            </Flex>
          </Flex>
        </Grid>

        <Grid columns={{ initial: '1', xs: '2', sm: '3', md: '5' }} gap="3">
          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Custom Hex Color
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick custom accent hex color"
                className="rt-BreadcrumbsCustomizerColorInput"
                value={normalizeHexForPicker(config.customColor, '#6366f1')}
                onChange={(event) => {
                  const hex = event.target.value;
                  setConfig((prev = initialMerged) => ({
                    ...prev,
                    color: 'custom',
                    customColor: hex,
                  }));
                }}
              />
              <TextField.Root
                placeholder="#6366f1"
                value={config.customColor}
                onChange={(event) => {
                  const val = event.target.value;
                  setConfig((prev = initialMerged) => ({
                    ...prev,
                    color: val.trim() ? 'custom' : prev.color === 'custom' ? 'violet' : prev.color,
                    customColor: val,
                  }));
                }}
              />
            </Flex>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Text Hex (Optional)
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick optional link text hex color"
                className="rt-BreadcrumbsCustomizerColorInput"
                value={normalizeHexForPicker(config.textColor, '#a78bfa')}
                onChange={(event) => updateConfig('textColor', event.target.value)}
              />
              <TextField.Root
                placeholder="Optional"
                value={config.textColor}
                onChange={(event) => updateConfig('textColor', event.target.value)}
              />
            </Flex>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Current Text Hex
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick optional current text hex color"
                className="rt-BreadcrumbsCustomizerColorInput"
                value={normalizeHexForPicker(config.activeTextColor, '#ffffff')}
                onChange={(event) => updateConfig('activeTextColor', event.target.value)}
              />
              <TextField.Root
                placeholder="Optional"
                value={config.activeTextColor}
                onChange={(event) => updateConfig('activeTextColor', event.target.value)}
              />
            </Flex>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Border Hex (Optional)
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick optional border hex color"
                className="rt-BreadcrumbsCustomizerColorInput"
                value={normalizeHexForPicker(config.borderColor, '#6366f1')}
                onChange={(event) => updateConfig('borderColor', event.target.value)}
              />
              <TextField.Root
                placeholder="Optional"
                value={config.borderColor}
                onChange={(event) => updateConfig('borderColor', event.target.value)}
              />
            </Flex>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Separator Hex
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick optional separator hex color"
                className="rt-BreadcrumbsCustomizerColorInput"
                value={normalizeHexForPicker(config.separatorColor, '#94a3b8')}
                onChange={(event) => updateConfig('separatorColor', event.target.value)}
              />
              <TextField.Root
                placeholder="Optional"
                value={config.separatorColor}
                onChange={(event) => updateConfig('separatorColor', event.target.value)}
              />
            </Flex>
          </Flex>
        </Grid>

        <Flex gap="4" wrap="wrap" align="center">
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.highContrast}
                onCheckedChange={(checked) => updateConfig('highContrast', checked)}
              />
              High contrast
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.truncate}
                onCheckedChange={(checked) => updateConfig('truncate', checked)}
              />
              Truncate long ancestors
            </Flex>
          </Text>
          <Flex align="center" gap="2">
            <Text size="2" color="gray">
              Wrap:
            </Text>
            <Select.Root
              size="1"
              value={config.wrapMode}
              onValueChange={(value) =>
                updateConfig('wrapMode', value as 'wrap' | 'nowrap' | 'scroll')
              }
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="wrap">wrap</Select.Item>
                <Select.Item value="nowrap">nowrap</Select.Item>
                <Select.Item value="scroll">scroll</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>
        </Flex>

        {showPreview && (
          <>
            <Separator size="4" />
            <Box p="4" style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-3)' }}>
              {children ? (
                children(breadcrumbsProps, config)
              ) : (
                <Breadcrumbs.Root items={items} {...breadcrumbsProps} />
              )}
            </Box>
          </>
        )}

        {showCode && (
          <Box
            p="3"
            style={{
              background: 'var(--gray-a2)',
              borderRadius: 'var(--radius-3)',
              border: '1px solid var(--gray-a4)',
            }}
          >
            <Flex justify="between" align="center" mb="2">
              <Text size="1" weight="bold" color="gray">
                Generated JSX
              </Text>
              <Button
                type="button"
                size="1"
                variant="soft"
                color={uiBadgeColor}
                onClick={handleCopy}
              >
                {copied ? 'Copied' : 'Copy JSX'}
              </Button>
            </Flex>
            <Box style={{ overflowX: 'auto' }}>
              <Code
                variant="ghost"
                size="2"
                style={{ whiteSpace: 'pre', display: 'block', padding: 0 }}
              >
                {codeSnippet}
              </Code>
            </Box>
          </Box>
        )}
      </Flex>
    </Card>
  );
};

BreadcrumbsCustomizer.displayName = 'BreadcrumbsCustomizer';

export { BreadcrumbsCustomizer, defaultBreadcrumbsCustomizerConfig, configToBreadcrumbsProps };
export type { BreadcrumbsCustomizerConfig, BreadcrumbsCustomizerProps };
