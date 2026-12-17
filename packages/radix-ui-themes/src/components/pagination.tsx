'use client';

import * as React from 'react';
import classNames from 'classnames';
import { useControllableState } from 'radix-ui/internal';

import { BaseButton } from './_internal/base-button.js';
import { Button } from './button.js';
import { Flex } from './flex.js';
import * as Select from './select.js';
import { Text } from './text.js';
import * as TextField from './text-field.js';
import {
  paginationItemPropDefs,
  paginationNavButtonPropDefs,
  paginationRootPropDefs,
} from './pagination.props.js';
import { extractProps } from '../helpers/extract-props.js';
import { mapResponsiveProp } from '../helpers/map-prop-values.js';
import { accentColors } from '../props/color.prop.js';
import { marginPropDefs } from '../props/margin.props.js';

import type { MarginProps } from '../props/margin.props.js';
import type { ComponentPropsWithout, RemovedProps } from '../helpers/component-props.js';
import type { GetPropDefTypes, Union } from '../props/prop-def.js';

type RadixAccentColor = (typeof accentColors)[number];
type PaginationColorValue = Union<string, RadixAccentColor>;

const accentColorSet = new Set<string>(accentColors);

function resolveAccentColor(colorProp?: PaginationColorValue): RadixAccentColor | undefined {
  const colorStr = colorProp ? String(colorProp) : undefined;
  return colorStr && accentColorSet.has(colorStr) ? (colorStr as RadixAccentColor) : undefined;
}

function resolveCustomColor(
  colorProp?: PaginationColorValue,
  customColorProp?: string,
): string | undefined {
  if (customColorProp) return customColorProp;
  const colorStr = colorProp ? String(colorProp) : undefined;
  return colorStr && !accentColorSet.has(colorStr) ? colorStr : undefined;
}

function getContrastTextColor(color: string): string | undefined {
  const trimmed = color.trim();
  const hexMatch = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(trimmed);
  if (!hexMatch) return undefined;
  let hex = hexMatch[1];
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  const r = Number.parseInt(hex.slice(0, 2), 16) / 255;
  const g = Number.parseInt(hex.slice(2, 4), 16) / 255;
  const b = Number.parseInt(hex.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance > 0.42 ? '#111827' : '#ffffff';
}

function readStyleVar(style: React.CSSProperties | undefined, key: string): string | undefined {
  if (!style) return undefined;
  const val = (style as Record<string, unknown>)[key];
  return typeof val === 'string' && val.trim().length > 0 ? val : undefined;
}

type PaginationPageToken = number | 'start-ellipsis' | 'end-ellipsis';

interface UsePaginationOptions {
  currentPage: number;
  totalPages: number;
  siblingCount?: number;
  boundaryCount?: number;
  showEllipsis?: boolean;
}

function range(start: number, end: number): number[] {
  const length = end - start + 1;
  if (length <= 0) return [];
  return Array.from({ length }, (_, idx) => start + idx);
}

function getPaginationRange({
  currentPage,
  totalPages,
  siblingCount = 1,
  boundaryCount = 1,
  showEllipsis = true,
}: UsePaginationOptions): PaginationPageToken[] {
  const safeTotal = Math.max(1, Math.floor(totalPages));
  const safeCurrent = Math.min(Math.max(1, Math.floor(currentPage)), safeTotal);
  const safeSibling = Math.max(0, Math.floor(siblingCount));
  const safeBoundary = Math.max(0, Math.floor(boundaryCount));

  if (!showEllipsis) {
    return range(1, safeTotal);
  }

  const startPages = range(1, Math.min(safeBoundary, safeTotal));
  const endPages = range(Math.max(safeTotal - safeBoundary + 1, safeBoundary + 1), safeTotal);

  const siblingsStart = Math.max(
    Math.min(safeCurrent - safeSibling, safeTotal - safeBoundary - safeSibling * 2 - 1),
    safeBoundary + 2,
  );

  const siblingsEnd = Math.min(
    Math.max(safeCurrent + safeSibling, safeBoundary + safeSibling * 2 + 2),
    safeTotal - safeBoundary - 1,
  );

  const items: PaginationPageToken[] = [...startPages];

  if (siblingsStart > safeBoundary + 2) {
    items.push('start-ellipsis');
  } else if (safeBoundary + 1 < safeTotal - safeBoundary) {
    items.push(safeBoundary + 1);
  }

  items.push(...range(siblingsStart, siblingsEnd));

  if (siblingsEnd < safeTotal - safeBoundary - 1) {
    items.push('end-ellipsis');
  } else if (safeTotal - safeBoundary > safeBoundary) {
    items.push(safeTotal - safeBoundary);
  }

  items.push(...endPages);

  return items;
}

function usePagination(options: UsePaginationOptions) {
  const safeTotal = Math.max(1, Math.floor(options.totalPages));
  const safeCurrent = Math.min(Math.max(1, Math.floor(options.currentPage)), safeTotal);

  const items = React.useMemo(
    () =>
      getPaginationRange({
        currentPage: safeCurrent,
        totalPages: safeTotal,
        siblingCount: options.siblingCount,
        boundaryCount: options.boundaryCount,
        showEllipsis: options.showEllipsis,
      }),
    [safeCurrent, safeTotal, options.siblingCount, options.boundaryCount, options.showEllipsis],
  );

  return {
    currentPage: safeCurrent,
    totalPages: safeTotal,
    items,
    hasPrevious: safeCurrent > 1,
    hasNext: safeCurrent < safeTotal,
  };
}

function mapPaginationSizeToControlSize(
  size: (typeof paginationRootPropDefs.size.values)[number],
): '1' | '2' | '3' {
  switch (size) {
    case '1':
      return '1';
    case '2':
      return '2';
    case '3':
    case '4':
      return '3';
  }
}

function mapPaginationSizeToTextSize(
  size: (typeof paginationRootPropDefs.size.values)[number],
): '1' | '2' | '3' | '4' {
  return size;
}

interface PaginationLabels {
  nav?: string;
  first?: string;
  previous?: string;
  next?: string;
  last?: string;
  page?: (page: number, active: boolean) => string;
  ellipsis?: string;
  pageSize?: string;
  jumpTo?: string;
  go?: string;
  of?: string;
}

interface PaginationSlotClassNames {
  root?: string;
  list?: string;
  item?: string;
  activeItem?: string;
  navButton?: string;
  ellipsis?: string;
  summary?: string;
  pageSize?: string;
  jumpTo?: string;
  compactStatus?: string;
}

interface PaginationSlotStyles {
  root?: React.CSSProperties;
  list?: React.CSSProperties;
  item?: React.CSSProperties;
  activeItem?: React.CSSProperties;
  navButton?: React.CSSProperties;
  ellipsis?: React.CSSProperties;
  summary?: React.CSSProperties;
  pageSize?: React.CSSProperties;
  jumpTo?: React.CSSProperties;
  compactStatus?: React.CSSProperties;
}

interface PaginationContextValue {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  pageSize: number;
  items: PaginationPageToken[];
  size: GetPropDefTypes<typeof paginationRootPropDefs>['size'];
  variant: GetPropDefTypes<typeof paginationRootPropDefs>['variant'];
  activeVariant: GetPropDefTypes<typeof paginationRootPropDefs>['activeVariant'];
  color: RadixAccentColor | undefined;
  customColor?: string;
  textColor?: string;
  borderColor?: string;
  highContrast?: boolean;
  radius: GetPropDefTypes<typeof paginationRootPropDefs>['radius'];
  attached: boolean;
  disabled: boolean;
  hrefBuilder?: (page: number) => string;
  labels: Required<PaginationLabels>;
  slotClassNames?: PaginationSlotClassNames;
  slotStyles?: PaginationSlotStyles;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const defaultLabels: Required<PaginationLabels> = {
  nav: 'Pagination',
  first: 'First',
  previous: 'Previous',
  next: 'Next',
  last: 'Last',
  page: (page, active) => (active ? `Page ${page}, current page` : `Page ${page}`),
  ellipsis: 'More pages',
  pageSize: 'Per page',
  jumpTo: 'Go to',
  go: 'Go',
  of: 'of',
};

const PaginationContext = React.createContext<PaginationContextValue | null>(null);

function usePaginationContext(componentName: string) {
  const context = React.useContext(PaginationContext);
  if (!context) {
    throw new Error(`\`${componentName}\` must be used within \`Pagination.Root\``);
  }
  return context;
}

type PaginationRootElement = React.ElementRef<'nav'>;
type PaginationRootOwnProps = GetPropDefTypes<typeof paginationRootPropDefs>;

interface PaginationRootProps
  extends
    ComponentPropsWithout<'nav', RemovedProps>,
    MarginProps,
    Omit<PaginationRootOwnProps, 'color'> {
  color?: PaginationColorValue;
  customColor?: string;
  textColor?: string;
  borderColor?: string;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  totalPages?: number;
  totalItems?: number;
  pageSize?: number;
  defaultPageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
  siblingCount?: number;
  boundaryCount?: number;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showNumbers?: boolean;
  showEllipsis?: boolean;
  showNavLabels?: boolean;
  showSummary?: boolean;
  showPageSize?: boolean;
  showJumpTo?: boolean;
  hrefBuilder?: (page: number) => string;
  labels?: PaginationLabels;
  classNames?: PaginationSlotClassNames;
  styles?: PaginationSlotStyles;
}

const PaginationRoot = React.forwardRef<PaginationRootElement, PaginationRootProps>(
  (props, forwardedRef) => {
    const {
      size = paginationRootPropDefs.size.default,
      variant = paginationRootPropDefs.variant.default,
      activeVariant = paginationRootPropDefs.activeVariant.default,
      attached = paginationRootPropDefs.attached.default,
      disabled = paginationRootPropDefs.disabled.default,
      highContrast,
      page: pageProp,
      defaultPage = 1,
      onPageChange: onPageChangeProp,
      totalPages: totalPagesProp,
      totalItems,
      pageSize: pageSizeProp,
      defaultPageSize = 10,
      onPageSizeChange: onPageSizeChangeProp,
      pageSizeOptions = [10, 20, 50, 100],
      siblingCount = 1,
      boundaryCount = 1,
      showFirstLast = false,
      showPrevNext = true,
      showNumbers = true,
      showEllipsis = true,
      showNavLabels = false,
      showSummary = false,
      showPageSize = false,
      showJumpTo = false,
      hrefBuilder,
      labels: labelsProp,
      classNames: slotClassNames,
      styles: slotStyles,
      children,
      className,
      style: styleProp,
      color,
      customColor: customColorProp,
      textColor: textColorProp,
      borderColor: borderColorProp,
      radius,
      ...restProps
    } = props;

    const mergedLabels = React.useMemo<Required<PaginationLabels>>(
      () => ({ ...defaultLabels, ...labelsProp }),
      [labelsProp],
    );

    const [pageSize = 10, setPageSize] = useControllableState({
      prop: pageSizeProp,
      defaultProp: defaultPageSize,
      onChange: onPageSizeChangeProp,
    });

    const computedTotalPages = React.useMemo(() => {
      if (totalPagesProp !== undefined) {
        return Math.max(1, Math.floor(totalPagesProp));
      }
      if (totalItems !== undefined) {
        return Math.max(1, Math.ceil(totalItems / Math.max(1, pageSize)));
      }
      return 1;
    }, [totalPagesProp, totalItems, pageSize]);

    const [rawPage = 1, setRawPage] = useControllableState({
      prop: pageProp,
      defaultProp: defaultPage,
      onChange: onPageChangeProp,
    });

    const { currentPage, totalPages, items } = usePagination({
      currentPage: rawPage,
      totalPages: computedTotalPages,
      siblingCount,
      boundaryCount,
      showEllipsis,
    });

    const handlePageChange = React.useCallback(
      (nextPage: number) => {
        if (disabled) return;
        const clamped = Math.min(Math.max(1, Math.floor(nextPage)), totalPages);
        if (clamped !== currentPage) {
          setRawPage(clamped);
        }
      },
      [disabled, totalPages, currentPage, setRawPage],
    );

    const handlePageSizeChange = React.useCallback(
      (nextSize: number) => {
        if (disabled) return;
        const validSize = Math.max(1, Math.floor(nextSize));
        setPageSize(validSize);
        if (totalItems !== undefined) {
          const nextTotal = Math.max(1, Math.ceil(totalItems / validSize));
          if (currentPage > nextTotal) {
            setRawPage(nextTotal);
          }
        }
      },
      [disabled, setPageSize, totalItems, currentPage, setRawPage],
    );

    const {
      className: extractedClassName,
      style: extractedStyle,
      activeVariant: _activeVariant,
      disabled: _disabled,
      ...cleanNavProps
    } = extractProps(
      {
        ...restProps,
        size,
        variant,
        activeVariant,
        attached,
        disabled,
        highContrast,
        radius,
        gap: restProps.gap ?? (attached ? '0' : paginationRootPropDefs.gap.default),
        className,
      },
      paginationRootPropDefs,
      marginPropDefs,
    );

    const styleCustomColor = readStyleVar(styleProp, '--pagination-custom-color');
    const styleTextColor = readStyleVar(styleProp, '--pagination-text-color');
    const styleBorderColor = readStyleVar(styleProp, '--pagination-border-color');

    const accentColor = resolveAccentColor(color);
    const propCustomColor = resolveCustomColor(color, customColorProp);
    const resolvedCustomColor = propCustomColor ?? styleCustomColor;
    const resolvedTextColor = textColorProp ?? styleTextColor;
    const resolvedBorderColor = borderColorProp ?? styleBorderColor;

    const contextValue = React.useMemo<PaginationContextValue>(
      () => ({
        currentPage,
        totalPages,
        totalItems,
        pageSize,
        items,
        size,
        variant,
        activeVariant,
        color: accentColor,
        customColor: resolvedCustomColor,
        textColor: resolvedTextColor,
        borderColor: resolvedBorderColor,
        highContrast,
        radius,
        attached,
        disabled,
        hrefBuilder,
        labels: mergedLabels,
        slotClassNames,
        slotStyles,
        onPageChange: handlePageChange,
        onPageSizeChange: handlePageSizeChange,
      }),
      [
        currentPage,
        totalPages,
        totalItems,
        pageSize,
        items,
        size,
        variant,
        activeVariant,
        accentColor,
        resolvedCustomColor,
        resolvedTextColor,
        resolvedBorderColor,
        highContrast,
        radius,
        attached,
        disabled,
        hrefBuilder,
        mergedLabels,
        slotClassNames,
        slotStyles,
        handlePageChange,
        handlePageSizeChange,
      ],
    );

    const autoContrastColor = resolvedCustomColor
      ? getContrastTextColor(resolvedCustomColor)
      : undefined;

    const navStyle: React.CSSProperties = {
      ...(resolvedCustomColor ? { '--pagination-custom-color': resolvedCustomColor } : undefined),
      ...(autoContrastColor ? { '--pagination-auto-contrast': autoContrastColor } : undefined),
      ...(resolvedTextColor ? { '--pagination-text-color': resolvedTextColor } : undefined),
      ...(resolvedBorderColor ? { '--pagination-border-color': resolvedBorderColor } : undefined),
      ...extractedStyle,
      ...styleProp,
      ...slotStyles?.root,
    };

    return (
      <PaginationContext.Provider value={contextValue}>
        <nav
          aria-label={restProps['aria-label'] ?? mergedLabels.nav}
          data-accent-color={accentColor || undefined}
          data-custom-color={resolvedCustomColor ? 'true' : undefined}
          data-custom-text-color={resolvedTextColor ? 'true' : undefined}
          data-custom-border-color={resolvedBorderColor ? 'true' : undefined}
          data-radius={radius}
          data-disabled={disabled || undefined}
          {...cleanNavProps}
          ref={forwardedRef}
          style={navStyle}
          className={classNames('rt-PaginationRoot', extractedClassName, slotClassNames?.root)}
        >
          {children ?? (
            <>
              {showSummary && <PaginationSummary />}
              <PaginationList>
                {showFirstLast && <PaginationFirst showLabel={showNavLabels} />}
                {showPrevNext && <PaginationPrevious showLabel={showNavLabels} />}
                {showNumbers && <PaginationPages />}
                {showPrevNext && <PaginationNext showLabel={showNavLabels} />}
                {showFirstLast && <PaginationLast showLabel={showNavLabels} />}
              </PaginationList>
              {(showPageSize || showJumpTo) && (
                <Flex align="center" gap="3" wrap="wrap" className="rt-PaginationControls">
                  {showPageSize && <PaginationPageSize options={pageSizeOptions} />}
                  {showJumpTo && <PaginationJumpTo />}
                </Flex>
              )}
            </>
          )}
        </nav>
      </PaginationContext.Provider>
    );
  },
);
PaginationRoot.displayName = 'Pagination.Root';

type PaginationListElement = React.ElementRef<'ul'>;
interface PaginationListProps extends ComponentPropsWithout<'ul', RemovedProps>, MarginProps {}

const PaginationList = React.forwardRef<PaginationListElement, PaginationListProps>(
  (props, forwardedRef) => {
    const context = usePaginationContext('Pagination.List');
    const { className, style, children, ...listProps } = extractProps(props, marginPropDefs);

    return (
      <ul
        {...listProps}
        ref={forwardedRef}
        style={{ ...context.slotStyles?.list, ...style }}
        className={classNames(
          'rt-reset',
          'rt-PaginationList',
          context.attached && 'rt-PaginationAttached',
          context.slotClassNames?.list,
          className,
        )}
      >
        {children}
      </ul>
    );
  },
);
PaginationList.displayName = 'Pagination.List';

type PaginationItemElement = React.ElementRef<typeof BaseButton>;
type PaginationItemOwnProps = GetPropDefTypes<typeof paginationItemPropDefs>;

interface PaginationItemProps
  extends
    ComponentPropsWithout<typeof BaseButton, RemovedProps | 'variant' | 'color'>,
    Omit<PaginationItemOwnProps, 'color'> {
  color?: PaginationColorValue;
  customColor?: string;
  textColor?: string;
  borderColor?: string;
  page?: number;
  href?: string;
}

const PaginationItem = React.forwardRef<PaginationItemElement, PaginationItemProps>(
  (props, forwardedRef) => {
    const context = usePaginationContext('Pagination.Item');
    const {
      page,
      active: activeProp,
      disabled: disabledProp,
      size = context.size,
      variant: variantProp,
      color: colorProp,
      customColor: customColorProp,
      textColor: textColorProp,
      borderColor: borderColorProp,
      highContrast = context.highContrast,
      radius = context.radius,
      href: hrefProp,
      asChild = false,
      children,
      className,
      style,
      onClick,
      type,
      ...itemProps
    } = props;

    const itemAccentColor = resolveAccentColor(colorProp);
    const itemCustomColor = resolveCustomColor(colorProp, customColorProp);
    const resolvedAccentColor =
      colorProp !== undefined || customColorProp !== undefined ? itemAccentColor : context.color;
    const resolvedCustomColor =
      colorProp !== undefined || customColorProp !== undefined
        ? itemCustomColor
        : context.customColor;
    const resolvedTextColor =
      textColorProp ?? readStyleVar(style, '--pagination-text-color') ?? context.textColor;
    const resolvedBorderColor =
      borderColorProp ?? readStyleVar(style, '--pagination-border-color') ?? context.borderColor;
    const itemAutoContrast = resolvedCustomColor
      ? getContrastTextColor(resolvedCustomColor)
      : undefined;

    const itemColorVars: Record<string, string> = {};
    if (itemCustomColor) itemColorVars['--pagination-custom-color'] = itemCustomColor;
    if (itemAutoContrast && itemCustomColor) {
      itemColorVars['--pagination-auto-contrast'] = itemAutoContrast;
    }
    if (textColorProp) itemColorVars['--pagination-text-color'] = textColorProp;
    if (borderColorProp) itemColorVars['--pagination-border-color'] = borderColorProp;

    const isActive = activeProp ?? (page !== undefined && page === context.currentPage);
    const isDisabled = Boolean(disabledProp ?? context.disabled);
    const resolvedVariant = variantProp ?? (isActive ? context.activeVariant : context.variant);
    const resolvedHref =
      !isDisabled && !asChild
        ? (hrefProp ?? (page !== undefined ? context.hrefBuilder?.(page) : undefined))
        : undefined;
    const useLink = Boolean(resolvedHref);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented || isDisabled) return;
      if (page !== undefined) {
        context.onPageChange(page);
      }
    };

    const buttonNode = (
      <BaseButton
        size={size}
        variant={resolvedVariant}
        color={resolvedAccentColor}
        highContrast={highContrast}
        radius={radius}
        disabled={isDisabled}
        aria-current={isActive ? 'page' : undefined}
        aria-label={
          itemProps['aria-label'] ??
          (page !== undefined ? context.labels.page(page, isActive) : undefined)
        }
        data-active={isActive || undefined}
        data-custom-color={resolvedCustomColor ? 'true' : undefined}
        data-custom-text-color={resolvedTextColor ? 'true' : undefined}
        data-custom-border-color={resolvedBorderColor ? 'true' : undefined}
        type={asChild || useLink ? undefined : (type ?? 'button')}
        {...itemProps}
        asChild={asChild || useLink}
        ref={forwardedRef}
        style={{
          ...itemColorVars,
          ...context.slotStyles?.item,
          ...(isActive ? context.slotStyles?.activeItem : undefined),
          ...style,
        }}
        className={classNames(
          'rt-PaginationButton',
          page !== undefined && 'rt-PaginationPageButton',
          context.slotClassNames?.item,
          isActive && context.slotClassNames?.activeItem,
          className,
        )}
        onClick={handleClick}
      >
        {useLink ? <a href={resolvedHref}>{children ?? page}</a> : (children ?? page)}
      </BaseButton>
    );

    return (
      <li
        className={classNames(
          'rt-PaginationListItem',
          page !== undefined && 'rt-PaginationPageItem',
        )}
      >
        {buttonNode}
      </li>
    );
  },
);
PaginationItem.displayName = 'Pagination.Item';

interface PaginationPagesProps {
  renderItem?: (page: number, state: { active: boolean; disabled: boolean }) => React.ReactNode;
}

const PaginationPages: React.FC<PaginationPagesProps> = ({ renderItem }) => {
  const context = usePaginationContext('Pagination.Pages');

  return (
    <>
      {context.items.map((item) => {
        if (item === 'start-ellipsis' || item === 'end-ellipsis') {
          return <PaginationEllipsis key={item} />;
        }
        const active = item === context.currentPage;
        if (renderItem) {
          return (
            <React.Fragment key={item}>
              {renderItem(item, { active, disabled: context.disabled })}
            </React.Fragment>
          );
        }
        return <PaginationItem key={item} page={item} active={active} />;
      })}
      <li
        className={classNames('rt-PaginationCompactStatus', context.slotClassNames?.compactStatus)}
        style={context.slotStyles?.compactStatus}
        aria-hidden="true"
      >
        <Text
          size={mapResponsiveProp(context.size, mapPaginationSizeToTextSize)}
          color="gray"
          className="rt-PaginationCompactStatusText"
        >
          {context.currentPage} {context.labels.of} {context.totalPages}
        </Text>
      </li>
    </>
  );
};
PaginationPages.displayName = 'Pagination.Pages';

type PaginationEllipsisElement = React.ElementRef<'span'>;
interface PaginationEllipsisProps extends ComponentPropsWithout<'span', RemovedProps> {}

const PaginationEllipsis = React.forwardRef<PaginationEllipsisElement, PaginationEllipsisProps>(
  ({ className, style, children, ...props }, forwardedRef) => {
    const context = usePaginationContext('Pagination.Ellipsis');
    return (
      <li className="rt-PaginationListItem rt-PaginationEllipsisItem" aria-hidden="true">
        <span
          {...props}
          ref={forwardedRef}
          style={{ ...context.slotStyles?.ellipsis, ...style }}
          className={classNames(
            'rt-PaginationEllipsis',
            context.slotClassNames?.ellipsis,
            className,
          )}
          title={context.labels.ellipsis}
        >
          {children ?? '…'}
        </span>
      </li>
    );
  },
);
PaginationEllipsis.displayName = 'Pagination.Ellipsis';

type PaginationNavButtonOwnProps = GetPropDefTypes<typeof paginationNavButtonPropDefs>;
interface PaginationNavButtonProps
  extends
    ComponentPropsWithout<typeof BaseButton, RemovedProps | 'variant' | 'color'>,
    Omit<PaginationNavButtonOwnProps, 'color'> {
  color?: PaginationColorValue;
  customColor?: string;
  textColor?: string;
  borderColor?: string;
  showLabel?: boolean;
  href?: string;
}

function createNavButton(displayName: string, direction: 'first' | 'previous' | 'next' | 'last') {
  const NavButton = React.forwardRef<PaginationItemElement, PaginationNavButtonProps>(
    (props, forwardedRef) => {
      const context = usePaginationContext(displayName);
      const {
        size = context.size,
        variant = context.variant,
        color: colorProp,
        customColor: customColorProp,
        textColor: textColorProp,
        borderColor: borderColorProp,
        highContrast = context.highContrast,
        radius = context.radius,
        disabled: disabledProp,
        showLabel = false,
        href: hrefProp,
        asChild = false,
        children,
        className,
        style,
        onClick,
        type,
        ...buttonProps
      } = props;

      const btnAccentColor = resolveAccentColor(colorProp);
      const btnCustomColor = resolveCustomColor(colorProp, customColorProp);
      const resolvedAccentColor =
        colorProp !== undefined || customColorProp !== undefined ? btnAccentColor : context.color;
      const resolvedCustomColor =
        colorProp !== undefined || customColorProp !== undefined
          ? btnCustomColor
          : context.customColor;
      const resolvedTextColor =
        textColorProp ?? readStyleVar(style, '--pagination-text-color') ?? context.textColor;
      const resolvedBorderColor =
        borderColorProp ?? readStyleVar(style, '--pagination-border-color') ?? context.borderColor;
      const btnAutoContrast = resolvedCustomColor
        ? getContrastTextColor(resolvedCustomColor)
        : undefined;

      const btnColorVars: Record<string, string> = {};
      if (btnCustomColor) btnColorVars['--pagination-custom-color'] = btnCustomColor;
      if (btnAutoContrast && btnCustomColor) {
        btnColorVars['--pagination-auto-contrast'] = btnAutoContrast;
      }
      if (textColorProp) btnColorVars['--pagination-text-color'] = textColorProp;
      if (borderColorProp) btnColorVars['--pagination-border-color'] = borderColorProp;

      const targetPage =
        direction === 'first'
          ? 1
          : direction === 'previous'
            ? Math.max(1, context.currentPage - 1)
            : direction === 'next'
              ? Math.min(context.totalPages, context.currentPage + 1)
              : context.totalPages;

      const atBoundary =
        direction === 'first' || direction === 'previous'
          ? context.currentPage <= 1
          : context.currentPage >= context.totalPages;

      const isDisabled = Boolean(disabledProp ?? (context.disabled || atBoundary));
      const labelText = context.labels[direction];
      const resolvedHref =
        !isDisabled && !asChild ? (hrefProp ?? context.hrefBuilder?.(targetPage)) : undefined;
      const useLink = Boolean(resolvedHref);

      const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (event.defaultPrevented || isDisabled) return;
        context.onPageChange(targetPage);
      };

      const icon = renderNavIcon(direction);
      const defaultContent = showLabel ? (
        direction === 'previous' || direction === 'first' ? (
          <>
            {icon}
            <span>{labelText}</span>
          </>
        ) : (
          <>
            <span>{labelText}</span>
            {icon}
          </>
        )
      ) : (
        icon
      );

      const content = children ?? defaultContent;

      return (
        <li className="rt-PaginationListItem">
          <BaseButton
            size={size}
            variant={variant}
            color={resolvedAccentColor}
            highContrast={highContrast}
            radius={radius}
            disabled={isDisabled}
            aria-label={buttonProps['aria-label'] ?? labelText}
            data-custom-color={resolvedCustomColor ? 'true' : undefined}
            data-custom-text-color={resolvedTextColor ? 'true' : undefined}
            data-custom-border-color={resolvedBorderColor ? 'true' : undefined}
            type={asChild || useLink ? undefined : (type ?? 'button')}
            {...buttonProps}
            asChild={asChild || useLink}
            ref={forwardedRef}
            style={{ ...btnColorVars, ...context.slotStyles?.navButton, ...style }}
            className={classNames(
              'rt-PaginationButton',
              !showLabel && !children && 'rt-PaginationIconButton',
              showLabel && 'rt-PaginationNavLabelButton',
              context.slotClassNames?.navButton,
              className,
            )}
            onClick={handleClick}
          >
            {useLink ? <a href={resolvedHref}>{content}</a> : content}
          </BaseButton>
        </li>
      );
    },
  );
  NavButton.displayName = displayName;
  return NavButton;
}

const PaginationFirst = createNavButton('Pagination.First', 'first');
const PaginationPrevious = createNavButton('Pagination.Previous', 'previous');
const PaginationNext = createNavButton('Pagination.Next', 'next');
const PaginationLast = createNavButton('Pagination.Last', 'last');

interface PaginationSummaryProps extends ComponentPropsWithout<'span', RemovedProps | 'children'> {
  size?: GetPropDefTypes<typeof paginationRootPropDefs>['size'];
  color?: PaginationContextValue['color'];
  highContrast?: boolean;
  children?:
    | React.ReactNode
    | ((info: {
        currentPage: number;
        totalPages: number;
        totalItems?: number;
        pageSize: number;
        startItem: number;
        endItem: number;
      }) => React.ReactNode);
}

const PaginationSummary = React.forwardRef<HTMLSpanElement, PaginationSummaryProps>(
  ({ children, className, style, size, color = 'gray', highContrast, ...props }, forwardedRef) => {
    const context = usePaginationContext('Pagination.Summary');
    const startItem =
      context.totalItems !== undefined && context.totalItems > 0
        ? (context.currentPage - 1) * context.pageSize + 1
        : 0;
    const endItem =
      context.totalItems !== undefined
        ? Math.min(context.currentPage * context.pageSize, context.totalItems)
        : 0;

    const content =
      typeof children === 'function'
        ? children({
            currentPage: context.currentPage,
            totalPages: context.totalPages,
            totalItems: context.totalItems,
            pageSize: context.pageSize,
            startItem,
            endItem,
          })
        : (children ??
          (context.totalItems !== undefined
            ? `${startItem}–${endItem} ${context.labels.of} ${context.totalItems}`
            : `Page ${context.currentPage} ${context.labels.of} ${context.totalPages}`));

    return (
      <Text
        as="span"
        size={size ?? mapResponsiveProp(context.size, mapPaginationSizeToTextSize)}
        color={color}
        highContrast={highContrast}
        {...props}
        ref={forwardedRef}
        style={{ ...context.slotStyles?.summary, ...style }}
        className={classNames('rt-PaginationSummary', context.slotClassNames?.summary, className)}
      >
        {content}
      </Text>
    );
  },
);
PaginationSummary.displayName = 'Pagination.Summary';

interface PaginationPageSizeProps {
  options?: number[];
  label?: string;
  size?: '1' | '2' | '3';
  variant?: 'classic' | 'surface' | 'soft' | 'ghost';
  color?: PaginationContextValue['color'];
  radius?: PaginationContextValue['radius'];
  className?: string;
}

const PaginationPageSize: React.FC<PaginationPageSizeProps> = ({
  options = [10, 20, 50, 100],
  label,
  size,
  variant = 'surface',
  color,
  radius,
  className,
}) => {
  const context = usePaginationContext('Pagination.PageSize');
  const labelId = React.useId();
  const resolvedControlSize =
    size ?? mapResponsiveProp(context.size, mapPaginationSizeToControlSize);
  const resolvedColor = color ?? context.color;
  const resolvedRadius = radius ?? context.radius;

  return (
    <Flex
      align="center"
      gap="2"
      style={context.slotStyles?.pageSize}
      className={classNames('rt-PaginationPageSize', context.slotClassNames?.pageSize, className)}
    >
      <Text
        id={labelId}
        size={mapResponsiveProp(context.size, mapPaginationSizeToTextSize)}
        color="gray"
        className="rt-PaginationControlLabel"
      >
        {label ?? context.labels.pageSize}
      </Text>
      <Select.Root
        size={resolvedControlSize}
        value={String(context.pageSize)}
        onValueChange={(value) => context.onPageSizeChange(Number(value))}
        disabled={context.disabled}
      >
        <Select.Trigger
          aria-labelledby={labelId}
          variant={variant}
          color={resolvedColor}
          radius={resolvedRadius}
          data-custom-color={context.customColor ? 'true' : undefined}
          data-custom-text-color={context.textColor ? 'true' : undefined}
          data-custom-border-color={context.borderColor ? 'true' : undefined}
          className="rt-PaginationSelectTrigger"
        />
        <Select.Content color={resolvedColor} highContrast={context.highContrast}>
          {options.map((opt) => (
            <Select.Item key={opt} value={String(opt)}>
              {opt}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </Flex>
  );
};
PaginationPageSize.displayName = 'Pagination.PageSize';

interface PaginationJumpToProps {
  label?: string;
  buttonLabel?: string;
  size?: '1' | '2' | '3';
  color?: PaginationContextValue['color'];
  radius?: PaginationContextValue['radius'];
  className?: string;
}

const PaginationJumpTo: React.FC<PaginationJumpToProps> = ({
  label,
  buttonLabel,
  size,
  color,
  radius,
  className,
}) => {
  const context = usePaginationContext('Pagination.JumpTo');
  const inputId = React.useId();
  const [draft, setDraft] = React.useState(String(context.currentPage));

  React.useEffect(() => {
    setDraft(String(context.currentPage));
  }, [context.currentPage]);

  const resolvedControlSize =
    size ?? mapResponsiveProp(context.size, mapPaginationSizeToControlSize);
  const resolvedColor = color ?? context.color;
  const resolvedRadius = radius ?? context.radius;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (context.disabled) return;
    const parsed = Number.parseInt(draft, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.min(Math.max(1, parsed), context.totalPages);
      context.onPageChange(clamped);
      setDraft(String(clamped));
    } else {
      setDraft(String(context.currentPage));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={context.slotStyles?.jumpTo}
      className={classNames('rt-PaginationJumpTo', context.slotClassNames?.jumpTo, className)}
    >
      <Text
        as="label"
        htmlFor={inputId}
        size={mapResponsiveProp(context.size, mapPaginationSizeToTextSize)}
        color="gray"
        className="rt-PaginationControlLabel"
      >
        {label ?? context.labels.jumpTo}
      </Text>
      <TextField.Root
        id={inputId}
        type="number"
        inputMode="numeric"
        min={1}
        max={context.totalPages}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        size={resolvedControlSize}
        color={resolvedColor}
        radius={resolvedRadius}
        disabled={context.disabled}
        data-custom-color={context.customColor ? 'true' : undefined}
        data-custom-text-color={context.textColor ? 'true' : undefined}
        data-custom-border-color={context.borderColor ? 'true' : undefined}
        className="rt-PaginationJumpToInput"
      />
      <Button
        type="submit"
        size={resolvedControlSize}
        variant="soft"
        color={resolvedColor}
        highContrast={context.highContrast}
        radius={resolvedRadius}
        disabled={context.disabled}
        data-custom-color={context.customColor ? 'true' : undefined}
        data-custom-text-color={context.textColor ? 'true' : undefined}
        data-custom-border-color={context.borderColor ? 'true' : undefined}
        className="rt-PaginationButton"
      >
        {buttonLabel ?? context.labels.go}
      </Button>
    </form>
  );
};
PaginationJumpTo.displayName = 'Pagination.JumpTo';

function renderNavIcon(direction: 'first' | 'previous' | 'next' | 'last') {
  switch (direction) {
    case 'first':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.85355 3.85355C7.04882 3.65829 7.04882 3.34171 6.85355 3.14645C6.65829 2.95118 6.34171 2.95118 6.14645 3.14645L2.14645 7.14645C1.95118 7.34171 1.95118 7.65829 2.14645 7.85355L6.14645 11.8536C6.34171 12.0488 6.65829 12.0488 6.85355 11.8536C7.04882 11.6583 7.04882 11.3417 6.85355 11.1464L3.20711 7.5L6.85355 3.85355ZM12.8536 3.85355C13.0488 3.65829 13.0488 3.34171 12.8536 3.14645C12.6583 2.95118 12.3417 2.95118 12.1464 3.14645L8.14645 7.14645C7.95118 7.34171 7.95118 7.65829 8.14645 7.85355L12.1464 11.8536C12.3417 12.0488 12.6583 12.0488 12.8536 11.8536C13.0488 11.6583 13.0488 11.3417 12.8536 11.1464L9.20711 7.5L12.8536 3.85355Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      );
    case 'previous':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M8.84182 3.13514C9.04327 3.32401 9.05348 3.64042 8.86462 3.84188L5.43521 7.49991L8.86462 11.1579C9.05348 11.3594 9.04327 11.6758 8.84182 11.8647C8.64036 12.0535 8.32394 12.0433 8.13508 11.8419L4.38508 7.84188C4.20477 7.64955 4.20477 7.35027 4.38508 7.15794L8.13508 3.15794C8.32394 2.95648 8.64036 2.94628 8.84182 3.13514Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      );
    case 'next':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      );
    case 'last':
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M2.14645 11.1464C1.95118 11.3417 1.95118 11.6583 2.14645 11.8536C2.34171 12.0488 2.65829 12.0488 2.85355 11.8536L6.85355 7.85355C7.04882 7.65829 7.04882 7.34171 6.85355 7.14645L2.85355 3.14645C2.65829 2.95118 2.34171 2.95118 2.14645 3.14645C1.95118 3.34171 1.95118 3.65829 2.14645 3.85355L5.79289 7.5L2.14645 11.1464ZM8.14645 11.1464C7.95118 11.3417 7.95118 11.6583 8.14645 11.8536C8.34171 12.0488 8.65829 12.0488 8.85355 11.8536L12.8536 7.85355C13.0488 7.65829 13.0488 7.34171 12.8536 7.14645L8.85355 3.14645C8.65829 2.95118 8.34171 2.95118 8.14645 3.14645C7.95118 3.34171 7.95118 3.65829 8.14645 3.85355L11.7929 7.5L8.14645 11.1464Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      );
  }
}

export {
  PaginationRoot as Root,
  PaginationList as List,
  PaginationItem as Item,
  PaginationPages as Pages,
  PaginationEllipsis as Ellipsis,
  PaginationFirst as First,
  PaginationPrevious as Previous,
  PaginationNext as Next,
  PaginationLast as Last,
  PaginationSummary as Summary,
  PaginationPageSize as PageSize,
  PaginationJumpTo as JumpTo,
  getPaginationRange,
  usePagination,
};
export type {
  PaginationRootProps as RootProps,
  PaginationListProps as ListProps,
  PaginationItemProps as ItemProps,
  PaginationPagesProps as PagesProps,
  PaginationEllipsisProps as EllipsisProps,
  PaginationNavButtonProps as NavButtonProps,
  PaginationSummaryProps as SummaryProps,
  PaginationPageSizeProps as PageSizeProps,
  PaginationJumpToProps as JumpToProps,
  PaginationLabels,
  PaginationColorValue,
  PaginationPageToken,
  PaginationSlotClassNames,
  PaginationSlotStyles,
  UsePaginationOptions,
};
