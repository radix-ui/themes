'use client';

import * as React from 'react';
import classNames from 'classnames';
import { useControllableState } from 'radix-ui/internal';

import { Badge } from './badge.js';
import { Box } from './box.js';
import { Button } from './button.js';
import { Card } from './card.js';
import { Code } from './code.js';
import { Flex } from './flex.js';
import { Grid } from './grid.js';
import { Heading } from './heading.js';
import * as Pagination from './pagination.js';
import { paginationRootPropDefs } from './pagination.props.js';
import * as Select from './select.js';
import { Separator } from './separator.js';
import { Switch } from './switch.js';
import { Text } from './text.js';
import * as TextField from './text-field.js';
import { accentColors } from '../props/color.prop.js';

import type { RootProps as PaginationRootProps } from './pagination.js';

type PaginationSize = (typeof paginationRootPropDefs.size.values)[number];
type PaginationVariant = (typeof paginationRootPropDefs.variant.values)[number];
type PaginationActiveVariant = (typeof paginationRootPropDefs.activeVariant.values)[number];
type PaginationColor = (typeof accentColors)[number];
type PaginationRadius = (typeof paginationRootPropDefs.radius.values)[number];

interface PaginationCustomizerConfig {
  sizeMode: PaginationSize | 'responsive';
  variant: PaginationVariant;
  activeVariant: PaginationActiveVariant;
  color: PaginationColor | 'custom';
  customColor: string;
  textColor: string;
  borderColor: string;
  radius: PaginationRadius;
  highContrast: boolean;
  attached: boolean;
  layoutMode: 'full' | 'compact' | 'responsive';
  siblingCount: number;
  boundaryCount: number;
  showFirstLast: boolean;
  showPrevNext: boolean;
  showNavLabels: boolean;
  showSummary: boolean;
  showPageSize: boolean;
  showJumpTo: boolean;
  disabled: boolean;
}

const defaultCustomizerConfig: PaginationCustomizerConfig = {
  sizeMode: '2',
  variant: 'surface',
  activeVariant: 'solid',
  color: 'violet',
  customColor: '',
  textColor: '',
  borderColor: '',
  radius: 'medium',
  highContrast: false,
  attached: false,
  layoutMode: 'responsive',
  siblingCount: 1,
  boundaryCount: 1,
  showFirstLast: true,
  showPrevNext: true,
  showNavLabels: false,
  showSummary: true,
  showPageSize: true,
  showJumpTo: true,
  disabled: false,
};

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

function configToPaginationProps(config: PaginationCustomizerConfig): Partial<PaginationRootProps> {
  const customHex = config.customColor.trim();
  const textHex = config.textColor.trim();
  const borderHex = config.borderColor.trim();
  return {
    size: config.sizeMode === 'responsive' ? { initial: '1', sm: '2', md: '3' } : config.sizeMode,
    variant: config.variant,
    activeVariant: config.activeVariant,
    color: config.color === 'custom' ? customHex || 'violet' : config.color,
    customColor: customHex || undefined,
    textColor: textHex || undefined,
    borderColor: borderHex || undefined,
    highContrast: config.highContrast,
    radius: config.radius,
    attached: config.attached,
    layout:
      config.layoutMode === 'responsive' ? { initial: 'compact', sm: 'full' } : config.layoutMode,
    siblingCount: config.siblingCount,
    boundaryCount: config.boundaryCount,
    showFirstLast: config.showFirstLast,
    showPrevNext: config.showPrevNext,
    showNavLabels: config.showNavLabels,
    showSummary: config.showSummary,
    showPageSize: config.showPageSize,
    showJumpTo: config.showJumpTo,
    disabled: config.disabled,
  };
}

function formatPaginationJsx(
  config: PaginationCustomizerConfig,
  totalItems: number,
  pageSize: number,
): string {
  const customHex = config.customColor.trim();
  const textHex = config.textColor.trim();
  const borderHex = config.borderColor.trim();
  const lines: string[] = ['<Pagination.Root'];
  lines.push('  page={page}');
  lines.push('  onPageChange={setPage}');
  lines.push(`  totalItems={${totalItems}}`);
  lines.push(`  pageSize={${pageSize}}`);
  if (config.showPageSize) {
    lines.push('  onPageSizeChange={setPageSize}');
  }
  lines.push(
    config.sizeMode === 'responsive'
      ? "  size={{ initial: '1', sm: '2', md: '3' }}"
      : `  size="${config.sizeMode}"`,
  );
  lines.push(`  variant="${config.variant}"`);
  lines.push(`  activeVariant="${config.activeVariant}"`);
  if (config.color === 'custom' && customHex) {
    lines.push(`  color="${customHex}"`);
  } else {
    lines.push(`  color="${config.color}"`);
    if (customHex) {
      lines.push(`  customColor="${customHex}"`);
    }
  }
  if (textHex) lines.push(`  textColor="${textHex}"`);
  if (borderHex) lines.push(`  borderColor="${borderHex}"`);
  if (config.highContrast) lines.push('  highContrast');
  lines.push(`  radius="${config.radius}"`);
  if (config.attached) lines.push('  attached');
  lines.push(
    config.layoutMode === 'responsive'
      ? "  layout={{ initial: 'compact', sm: 'full' }}"
      : `  layout="${config.layoutMode}"`,
  );
  if (config.siblingCount !== 1) lines.push(`  siblingCount={${config.siblingCount}}`);
  if (config.boundaryCount !== 1) lines.push(`  boundaryCount={${config.boundaryCount}}`);
  if (config.showFirstLast) lines.push('  showFirstLast');
  if (!config.showPrevNext) lines.push('  showPrevNext={false}');
  if (config.showNavLabels) lines.push('  showNavLabels');
  if (config.showSummary) lines.push('  showSummary');
  if (config.showPageSize) lines.push('  showPageSize');
  if (config.showJumpTo) lines.push('  showJumpTo');
  if (config.disabled) lines.push('  disabled');
  lines.push('  justify="between"');
  lines.push('/>');
  return lines.join('\n');
}

interface PaginationCustomizerProps {
  config?: PaginationCustomizerConfig;
  defaultConfig?: Partial<PaginationCustomizerConfig>;
  onConfigChange?: (config: PaginationCustomizerConfig) => void;
  totalItems?: number;
  initialPage?: number;
  initialPageSize?: number;
  title?: string;
  showPreview?: boolean;
  showCode?: boolean;
  className?: string;
  children?: (
    paginationProps: Partial<PaginationRootProps>,
    config: PaginationCustomizerConfig,
  ) => React.ReactNode;
}

const PaginationCustomizer: React.FC<PaginationCustomizerProps> = ({
  config: configProp,
  defaultConfig,
  onConfigChange,
  totalItems = 240,
  initialPage = 4,
  initialPageSize = 10,
  title = 'Interactive Customizer',
  showPreview = true,
  showCode = true,
  className,
  children,
}) => {
  const initialMerged = React.useMemo<PaginationCustomizerConfig>(
    () => ({ ...defaultCustomizerConfig, ...defaultConfig }),
    [defaultConfig],
  );

  const [config = initialMerged, setConfig] = useControllableState<PaginationCustomizerConfig>({
    prop: configProp,
    defaultProp: initialMerged,
    onChange: onConfigChange,
  });

  const [page, setPage] = React.useState(initialPage);
  const [pageSize, setPageSize] = React.useState(initialPageSize);
  const [copied, setCopied] = React.useState(false);

  const updateConfig = React.useCallback(
    <K extends keyof PaginationCustomizerConfig>(key: K, value: PaginationCustomizerConfig[K]) => {
      setConfig((prev = initialMerged) => ({ ...prev, [key]: value }));
    },
    [initialMerged, setConfig],
  );

  const paginationProps = React.useMemo(() => configToPaginationProps(config), [config]);
  const codeSnippet = React.useMemo(
    () => formatPaginationJsx(config, totalItems, pageSize),
    [config, totalItems, pageSize],
  );

  const handleCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }, [codeSnippet]);

  const uiBadgeColor: PaginationColor = config.color === 'custom' ? 'gray' : config.color;

  return (
    <Card size="3" className={classNames('rt-PaginationCustomizer', className)}>
      <Flex direction="column" gap="5">
        <Flex justify="between" align="center" wrap="wrap" gap="3">
          <Flex align="center" gap="2">
            <Heading size="4">{title}</Heading>
            <Badge color={uiBadgeColor} variant="soft">
              {config.variant} / {config.activeVariant}
            </Badge>
          </Flex>
          <Flex align="center" gap="3" wrap="wrap">
            <Text size="2" color="gray">
              Page <Code>{page}</Code> · Size <Code>{pageSize}</Code> · Total{' '}
              <Code>{totalItems}</Code>
            </Text>
            <Button
              type="button"
              size="1"
              variant="soft"
              color="gray"
              onClick={() => {
                setConfig(initialMerged);
                setPage(initialPage);
                setPageSize(initialPageSize);
              }}
            >
              Reset
            </Button>
          </Flex>
        </Flex>

        <Grid columns={{ initial: '1', xs: '2', sm: '3', md: '4' }} gap="4">
          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Size
            </Text>
            <Select.Root
              value={config.sizeMode}
              onValueChange={(value) =>
                updateConfig('sizeMode', value as PaginationCustomizerConfig['sizeMode'])
              }
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="responsive">Responsive (1 → 2 → 3)</Select.Item>
                {paginationRootPropDefs.size.values.map((s) => (
                  <Select.Item key={s} value={s}>
                    Size {s}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Variant (Inactive)
            </Text>
            <Select.Root
              value={config.variant}
              onValueChange={(value) => updateConfig('variant', value as PaginationVariant)}
            >
              <Select.Trigger />
              <Select.Content>
                {paginationRootPropDefs.variant.values.map((v) => (
                  <Select.Item key={v} value={v}>
                    {v}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Active Variant
            </Text>
            <Select.Root
              value={config.activeVariant}
              onValueChange={(value) =>
                updateConfig('activeVariant', value as PaginationActiveVariant)
              }
            >
              <Select.Trigger />
              <Select.Content>
                {paginationRootPropDefs.activeVariant.values.map((v) => (
                  <Select.Item key={v} value={v}>
                    {v}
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
                const nextColor = value as PaginationCustomizerConfig['color'];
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
              onValueChange={(value) => updateConfig('radius', value as PaginationRadius)}
            >
              <Select.Trigger />
              <Select.Content>
                {paginationRootPropDefs.radius.values.map((r) => (
                  <Select.Item key={r} value={r}>
                    {r}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Layout Mode
            </Text>
            <Select.Root
              value={config.layoutMode}
              onValueChange={(value) =>
                updateConfig('layoutMode', value as PaginationCustomizerConfig['layoutMode'])
              }
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="responsive">Responsive (compact → full)</Select.Item>
                <Select.Item value="full">Full</Select.Item>
                <Select.Item value="compact">Compact</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Sibling Count
            </Text>
            <Select.Root
              value={String(config.siblingCount)}
              onValueChange={(value) => updateConfig('siblingCount', Number(value))}
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="0">0 siblings</Select.Item>
                <Select.Item value="1">1 sibling</Select.Item>
                <Select.Item value="2">2 siblings</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Boundary Count
            </Text>
            <Select.Root
              value={String(config.boundaryCount)}
              onValueChange={(value) => updateConfig('boundaryCount', Number(value))}
            >
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="0">0 boundaries</Select.Item>
                <Select.Item value="1">1 boundary</Select.Item>
                <Select.Item value="2">2 boundaries</Select.Item>
              </Select.Content>
            </Select.Root>
          </Flex>
        </Grid>

        <Grid columns={{ initial: '1', sm: '3' }} gap="4">
          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Custom Hex Color (Optional)
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick custom hex color"
                className="rt-PaginationCustomizerColorInput"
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
              {config.customColor && (
                <Button
                  type="button"
                  size="1"
                  variant="ghost"
                  color="gray"
                  onClick={() =>
                    setConfig((prev = initialMerged) => ({
                      ...prev,
                      color: prev.color === 'custom' ? 'violet' : prev.color,
                      customColor: '',
                    }))
                  }
                >
                  Clear
                </Button>
              )}
            </Flex>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Text Color Hex (Optional)
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick optional text hex color"
                className="rt-PaginationCustomizerColorInput"
                value={normalizeHexForPicker(config.textColor, '#ffffff')}
                onChange={(event) => updateConfig('textColor', event.target.value)}
              />
              <TextField.Root
                placeholder="Optional (#ffffff)"
                value={config.textColor}
                onChange={(event) => updateConfig('textColor', event.target.value)}
              />
              {config.textColor && (
                <Button
                  type="button"
                  size="1"
                  variant="ghost"
                  color="gray"
                  onClick={() => updateConfig('textColor', '')}
                >
                  Clear
                </Button>
              )}
            </Flex>
          </Flex>

          <Flex direction="column" gap="1">
            <Text size="1" weight="bold" color="gray">
              Border Color Hex (Optional)
            </Text>
            <Flex align="center" gap="2">
              <input
                type="color"
                aria-label="Pick optional border hex color"
                className="rt-PaginationCustomizerColorInput"
                value={normalizeHexForPicker(config.borderColor, '#4f46e5')}
                onChange={(event) => updateConfig('borderColor', event.target.value)}
              />
              <TextField.Root
                placeholder="Optional (#4f46e5)"
                value={config.borderColor}
                onChange={(event) => updateConfig('borderColor', event.target.value)}
              />
              {config.borderColor && (
                <Button
                  type="button"
                  size="1"
                  variant="ghost"
                  color="gray"
                  onClick={() => updateConfig('borderColor', '')}
                >
                  Clear
                </Button>
              )}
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
                checked={config.attached}
                onCheckedChange={(checked) => updateConfig('attached', checked)}
              />
              Attached bar
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.showFirstLast}
                onCheckedChange={(checked) => updateConfig('showFirstLast', checked)}
              />
              First / Last
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.showPrevNext}
                onCheckedChange={(checked) => updateConfig('showPrevNext', checked)}
              />
              Prev / Next
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.showNavLabels}
                onCheckedChange={(checked) => updateConfig('showNavLabels', checked)}
              />
              Nav labels
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.showSummary}
                onCheckedChange={(checked) => updateConfig('showSummary', checked)}
              />
              Summary
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.showPageSize}
                onCheckedChange={(checked) => updateConfig('showPageSize', checked)}
              />
              Page size
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.showJumpTo}
                onCheckedChange={(checked) => updateConfig('showJumpTo', checked)}
              />
              Jump to page
            </Flex>
          </Text>
          <Text as="label" size="2">
            <Flex gap="2" align="center">
              <Switch
                checked={config.disabled}
                onCheckedChange={(checked) => updateConfig('disabled', checked)}
              />
              Disabled
            </Flex>
          </Text>
        </Flex>

        {showPreview && (
          <>
            <Separator size="4" />
            <Box p="4" style={{ background: 'var(--gray-a2)', borderRadius: 'var(--radius-3)' }}>
              {children ? (
                children(paginationProps, config)
              ) : (
                <Pagination.Root
                  page={page}
                  onPageChange={setPage}
                  totalItems={totalItems}
                  pageSize={pageSize}
                  onPageSizeChange={setPageSize}
                  justify="between"
                  {...paginationProps}
                />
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

PaginationCustomizer.displayName = 'PaginationCustomizer';

export { PaginationCustomizer, defaultCustomizerConfig, configToPaginationProps };
export type { PaginationCustomizerConfig, PaginationCustomizerProps };
