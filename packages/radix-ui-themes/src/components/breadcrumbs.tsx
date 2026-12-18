'use client';

import * as React from 'react';
import classNames from 'classnames';
import { Slot } from 'radix-ui';

import * as DropdownMenu from './dropdown-menu.js';
import {
  breadcrumbsItemPropDefs,
  breadcrumbsLinkPropDefs,
  breadcrumbsRootPropDefs,
  separatorPresets,
} from './breadcrumbs.props.js';
import { extractProps } from '../helpers/extract-props.js';
import { accentColors } from '../props/color.prop.js';
import { marginPropDefs } from '../props/margin.props.js';

import type { MarginProps } from '../props/margin.props.js';
import type { ComponentPropsWithout, RemovedProps } from '../helpers/component-props.js';
import type { GetPropDefTypes, Union } from '../props/prop-def.js';

type RadixAccentColor = (typeof accentColors)[number];
type BreadcrumbsColorValue = Union<string, RadixAccentColor>;
type BreadcrumbsSeparatorPreset = (typeof separatorPresets)[number];
type BreadcrumbsSeparatorValue = BreadcrumbsSeparatorPreset | React.ReactNode;

const accentColorSet = new Set<string>(accentColors);

function resolveAccentColor(colorProp?: BreadcrumbsColorValue): RadixAccentColor | undefined {
  const colorStr = colorProp ? String(colorProp) : undefined;
  return colorStr && accentColorSet.has(colorStr) ? (colorStr as RadixAccentColor) : undefined;
}

function resolveCustomColor(
  colorProp?: BreadcrumbsColorValue,
  customColorProp?: string,
): string | undefined {
  if (customColorProp) return customColorProp;
  const colorStr = colorProp ? String(colorProp) : undefined;
  return colorStr && !accentColorSet.has(colorStr) ? colorStr : undefined;
}

function readStyleVar(style: React.CSSProperties | undefined, key: string): string | undefined {
  if (!style) return undefined;
  const val = (style as Record<string, unknown>)[key];
  return typeof val === 'string' && val.trim().length > 0 ? val : undefined;
}

interface BreadcrumbItemData {
  id?: string;
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  current?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

interface BreadcrumbsSlotClassNames {
  root?: string;
  list?: string;
  item?: string;
  link?: string;
  current?: string;
  separator?: string;
  ellipsis?: string;
}

interface BreadcrumbsSlotStyles {
  root?: React.CSSProperties;
  list?: React.CSSProperties;
  item?: React.CSSProperties;
  link?: React.CSSProperties;
  current?: React.CSSProperties;
  separator?: React.CSSProperties;
  ellipsis?: React.CSSProperties;
}

interface BreadcrumbsContextValue {
  size: GetPropDefTypes<typeof breadcrumbsRootPropDefs>['size'];
  variant: GetPropDefTypes<typeof breadcrumbsRootPropDefs>['variant'];
  underline: GetPropDefTypes<typeof breadcrumbsRootPropDefs>['underline'];
  collapse: GetPropDefTypes<typeof breadcrumbsRootPropDefs>['collapse'];
  color: RadixAccentColor | undefined;
  customColor?: string;
  textColor?: string;
  activeTextColor?: string;
  borderColor?: string;
  separatorColor?: string;
  highContrast?: boolean;
  radius: GetPropDefTypes<typeof breadcrumbsRootPropDefs>['radius'];
  weight: GetPropDefTypes<typeof breadcrumbsRootPropDefs>['weight'];
  truncate: boolean;
  separator: BreadcrumbsSeparatorValue;
  maxItems?: number;
  itemsBeforeCollapse: number;
  itemsAfterCollapse: number;
  ellipsisMode: 'menu' | 'expand';
  ellipsisLabel: string;
  slotClassNames?: BreadcrumbsSlotClassNames;
  slotStyles?: BreadcrumbsSlotStyles;
}

const BreadcrumbsContext = React.createContext<BreadcrumbsContextValue | null>(null);

function useBreadcrumbsContext(componentName: string) {
  const context = React.useContext(BreadcrumbsContext);
  if (!context) {
    throw new Error(`\`${componentName}\` must be used within \`Breadcrumbs.Root\``);
  }
  return context;
}

type BreadcrumbsRootElement = React.ElementRef<'nav'>;
type BreadcrumbsRootOwnProps = GetPropDefTypes<typeof breadcrumbsRootPropDefs>;

interface BreadcrumbsRootProps
  extends
    ComponentPropsWithout<'nav', RemovedProps>,
    MarginProps,
    Omit<BreadcrumbsRootOwnProps, 'color'> {
  color?: BreadcrumbsColorValue;
  customColor?: string;
  textColor?: string;
  activeTextColor?: string;
  borderColor?: string;
  separatorColor?: string;
  separator?: BreadcrumbsSeparatorValue;
  maxItems?: number;
  itemsBeforeCollapse?: number;
  itemsAfterCollapse?: number;
  ellipsisMode?: 'menu' | 'expand';
  ellipsisLabel?: string;
  truncate?: boolean;
  maxItemWidth?: string;
  items?: BreadcrumbItemData[];
  renderItem?: (
    item: BreadcrumbItemData,
    state: { index: number; isLast: boolean; isCurrent: boolean },
  ) => React.ReactNode;
  classNames?: BreadcrumbsSlotClassNames;
  styles?: BreadcrumbsSlotStyles;
}

const BreadcrumbsRoot = React.forwardRef<BreadcrumbsRootElement, BreadcrumbsRootProps>(
  (props, forwardedRef) => {
    const {
      size = breadcrumbsRootPropDefs.size.default,
      variant = breadcrumbsRootPropDefs.variant.default,
      underline = breadcrumbsRootPropDefs.underline.default,
      collapse = breadcrumbsRootPropDefs.collapse.default,
      wrap = breadcrumbsRootPropDefs.wrap.default,
      separator = 'chevron',
      maxItems,
      itemsBeforeCollapse = 1,
      itemsAfterCollapse = 2,
      ellipsisMode = 'menu',
      ellipsisLabel = 'Show hidden breadcrumb levels',
      truncate = false,
      maxItemWidth,
      items,
      renderItem,
      classNames: slotClassNames,
      styles: slotStyles,
      highContrast,
      radius,
      weight,
      color,
      customColor: customColorProp,
      textColor: textColorProp,
      activeTextColor: activeTextColorProp,
      borderColor: borderColorProp,
      separatorColor: separatorColorProp,
      className,
      style: styleProp,
      children,
      ...restProps
    } = props;

    const {
      className: extractedClassName,
      style: extractedStyle,
      ...cleanNavProps
    } = extractProps(
      {
        ...restProps,
        size,
        variant,
        underline,
        collapse,
        wrap,
        highContrast,
        weight,
        className,
      },
      {
        size: breadcrumbsRootPropDefs.size,
        variant: breadcrumbsRootPropDefs.variant,
        underline: breadcrumbsRootPropDefs.underline,
        collapse: breadcrumbsRootPropDefs.collapse,
        wrap: breadcrumbsRootPropDefs.wrap,
        highContrast: breadcrumbsRootPropDefs.highContrast,
        weight: breadcrumbsRootPropDefs.weight,
        gap: breadcrumbsRootPropDefs.gap,
      },
      marginPropDefs,
    );

    const styleCustomColor = readStyleVar(styleProp, '--breadcrumbs-custom-color');
    const styleTextColor = readStyleVar(styleProp, '--breadcrumbs-text-color');
    const styleActiveTextColor = readStyleVar(styleProp, '--breadcrumbs-active-text-color');
    const styleBorderColor = readStyleVar(styleProp, '--breadcrumbs-border-color');
    const styleSeparatorColor = readStyleVar(styleProp, '--breadcrumbs-separator-color');

    const accentColor = resolveAccentColor(color);
    const propCustomColor = resolveCustomColor(color, customColorProp);
    const resolvedCustomColor = propCustomColor ?? styleCustomColor;
    const resolvedTextColor = textColorProp ?? styleTextColor;
    const resolvedActiveTextColor = activeTextColorProp ?? styleActiveTextColor;
    const resolvedBorderColor = borderColorProp ?? styleBorderColor;
    const resolvedSeparatorColor = separatorColorProp ?? styleSeparatorColor;

    const contextValue = React.useMemo<BreadcrumbsContextValue>(
      () => ({
        size,
        variant,
        underline,
        collapse,
        color: accentColor,
        customColor: resolvedCustomColor,
        textColor: resolvedTextColor,
        activeTextColor: resolvedActiveTextColor,
        borderColor: resolvedBorderColor,
        separatorColor: resolvedSeparatorColor,
        highContrast,
        radius,
        weight,
        truncate,
        separator,
        maxItems,
        itemsBeforeCollapse,
        itemsAfterCollapse,
        ellipsisMode,
        ellipsisLabel,
        slotClassNames,
        slotStyles,
      }),
      [
        size,
        variant,
        underline,
        collapse,
        accentColor,
        resolvedCustomColor,
        resolvedTextColor,
        resolvedActiveTextColor,
        resolvedBorderColor,
        resolvedSeparatorColor,
        highContrast,
        radius,
        weight,
        truncate,
        separator,
        maxItems,
        itemsBeforeCollapse,
        itemsAfterCollapse,
        ellipsisMode,
        ellipsisLabel,
        slotClassNames,
        slotStyles,
      ],
    );

    const navStyle: React.CSSProperties = {
      ...(resolvedCustomColor ? { '--breadcrumbs-custom-color': resolvedCustomColor } : undefined),
      ...(resolvedTextColor ? { '--breadcrumbs-text-color': resolvedTextColor } : undefined),
      ...(resolvedActiveTextColor
        ? { '--breadcrumbs-active-text-color': resolvedActiveTextColor }
        : undefined),
      ...(resolvedBorderColor ? { '--breadcrumbs-border-color': resolvedBorderColor } : undefined),
      ...(resolvedSeparatorColor
        ? { '--breadcrumbs-separator-color': resolvedSeparatorColor }
        : undefined),
      ...(maxItemWidth ? { '--breadcrumbs-item-max-width': maxItemWidth } : undefined),
      ...extractedStyle,
      ...styleProp,
      ...slotStyles?.root,
    };

    return (
      <BreadcrumbsContext.Provider value={contextValue}>
        <nav
          aria-label={restProps['aria-label'] ?? 'Breadcrumbs'}
          data-accent-color={accentColor || undefined}
          data-custom-color={resolvedCustomColor ? 'true' : undefined}
          data-custom-text-color={resolvedTextColor ? 'true' : undefined}
          data-custom-active-text-color={resolvedActiveTextColor ? 'true' : undefined}
          data-custom-border-color={resolvedBorderColor ? 'true' : undefined}
          data-custom-separator-color={resolvedSeparatorColor ? 'true' : undefined}
          data-radius={radius}
          {...cleanNavProps}
          ref={forwardedRef}
          style={navStyle}
          className={classNames('rt-BreadcrumbsRoot', extractedClassName, slotClassNames?.root)}
        >
          {children ??
            (items && (
              <BreadcrumbsList>
                {items.map((item, index) => {
                  const isLast = index === items.length - 1;
                  const isCurrent = item.current ?? isLast;
                  if (renderItem) {
                    return (
                      <React.Fragment key={item.id ?? `${index}`}>
                        {renderItem(item, { index, isLast, isCurrent })}
                      </React.Fragment>
                    );
                  }
                  return (
                    <BreadcrumbsItem
                      key={item.id ?? `${index}`}
                      href={item.href}
                      icon={item.icon}
                      current={isCurrent}
                      disabled={item.disabled}
                      onClick={item.onClick}
                    >
                      {item.label}
                    </BreadcrumbsItem>
                  );
                })}
              </BreadcrumbsList>
            ))}
        </nav>
      </BreadcrumbsContext.Provider>
    );
  },
);
BreadcrumbsRoot.displayName = 'Breadcrumbs.Root';

type BreadcrumbsListElement = React.ElementRef<'ol'>;
interface BreadcrumbsListProps extends ComponentPropsWithout<'ol', RemovedProps>, MarginProps {}

const BreadcrumbsList = React.forwardRef<BreadcrumbsListElement, BreadcrumbsListProps>(
  (props, forwardedRef) => {
    const context = useBreadcrumbsContext('Breadcrumbs.List');
    const { className, style, children, ...listProps } = extractProps(props, marginPropDefs);
    const [expanded, setExpanded] = React.useState(false);

    const childArray = React.Children.toArray(children);
    const hasManualEllipsis = childArray.some(
      (child) => React.isValidElement(child) && child.type === BreadcrumbsEllipsis,
    );

    const before = Math.max(1, context.itemsBeforeCollapse);
    const after = Math.max(1, context.itemsAfterCollapse);
    const canCollapse = !hasManualEllipsis && !expanded && childArray.length > before + after;

    const shouldHardCollapse =
      canCollapse && context.maxItems !== undefined && childArray.length > context.maxItems;
    const hasResponsiveCollapse =
      canCollapse &&
      !shouldHardCollapse &&
      (context.collapse === 'middle' ||
        (typeof context.collapse === 'object' &&
          Object.values(context.collapse).includes('middle')));

    let renderedChildren: React.ReactNode = children;

    if (shouldHardCollapse) {
      const startItems = childArray.slice(0, before);
      const middleItems = childArray.slice(before, childArray.length - after);
      const endItems = childArray.slice(childArray.length - after);
      const collapsedInfo = middleItems.map(extractCollapsedItemInfo);

      renderedChildren = (
        <>
          {startItems}
          <BreadcrumbsEllipsis
            collapsedItems={collapsedInfo}
            onExpand={context.ellipsisMode === 'expand' ? () => setExpanded(true) : undefined}
          />
          {endItems}
        </>
      );
    } else if (hasResponsiveCollapse) {
      const startItems = childArray.slice(0, before);
      const middleItems = childArray.slice(before, childArray.length - after);
      const endItems = childArray.slice(childArray.length - after);
      const collapsedInfo = middleItems.map(extractCollapsedItemInfo);

      renderedChildren = (
        <>
          {startItems}
          <BreadcrumbsEllipsis
            responsiveOnly
            collapsedItems={collapsedInfo}
            onExpand={context.ellipsisMode === 'expand' ? () => setExpanded(true) : undefined}
          />
          {middleItems.map((child, idx) =>
            React.isValidElement<Record<string, unknown>>(child)
              ? React.cloneElement(child, {
                  key: child.key ?? `collapsed-middle-${idx}`,
                  'data-collapsed-middle': 'true',
                })
              : child,
          )}
          {endItems}
        </>
      );
    }

    return (
      <ol
        {...listProps}
        ref={forwardedRef}
        style={{ ...context.slotStyles?.list, ...style }}
        className={classNames(
          'rt-reset',
          'rt-BreadcrumbsList',
          context.slotClassNames?.list,
          className,
        )}
      >
        {renderedChildren}
      </ol>
    );
  },
);
BreadcrumbsList.displayName = 'Breadcrumbs.List';

type BreadcrumbsItemElement = React.ElementRef<'li'>;
type BreadcrumbsItemOwnProps = GetPropDefTypes<typeof breadcrumbsItemPropDefs>;

interface BreadcrumbsItemProps
  extends
    ComponentPropsWithout<'li', RemovedProps | 'onClick'>,
    Omit<BreadcrumbsItemOwnProps, 'color'> {
  color?: BreadcrumbsColorValue;
  customColor?: string;
  textColor?: string;
  borderColor?: string;
  href?: string;
  icon?: React.ReactNode;
  hideSeparator?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

const BreadcrumbsItem = React.forwardRef<BreadcrumbsItemElement, BreadcrumbsItemProps>(
  (props, forwardedRef) => {
    const context = useBreadcrumbsContext('Breadcrumbs.Item');
    const {
      current = false,
      disabled = false,
      asChild = false,
      href,
      icon,
      hideSeparator = false,
      truncate = context.truncate,
      color: colorProp,
      customColor: customColorProp,
      textColor: textColorProp,
      borderColor: borderColorProp,
      highContrast = context.highContrast,
      radius = context.radius,
      className,
      style,
      children,
      onClick,
      ...liProps
    } = props;

    const itemAccentColor = resolveAccentColor(colorProp);
    const itemCustomColor = resolveCustomColor(colorProp, customColorProp);
    const resolvedAccentColor =
      colorProp !== undefined || customColorProp !== undefined ? itemAccentColor : context.color;
    const resolvedCustomColor =
      colorProp !== undefined || customColorProp !== undefined
        ? itemCustomColor
        : context.customColor;

    const itemStyle: React.CSSProperties = {
      ...(itemCustomColor ? { '--breadcrumbs-custom-color': itemCustomColor } : undefined),
      ...(textColorProp ? { '--breadcrumbs-text-color': textColorProp } : undefined),
      ...(borderColorProp ? { '--breadcrumbs-border-color': borderColorProp } : undefined),
      ...context.slotStyles?.item,
      ...style,
    };

    const hasExplicitChildLink =
      !asChild &&
      React.Children.toArray(children).some(
        (child) => React.isValidElement(child) && child.type === BreadcrumbsLink,
      );

    let itemContent: React.ReactNode;
    if (hasExplicitChildLink) {
      itemContent = icon ? (
        <>
          <span className="rt-BreadcrumbsItemIcon" aria-hidden="true">
            {icon}
          </span>
          {children}
        </>
      ) : (
        children
      );
    } else if (asChild) {
      itemContent = (
        <BreadcrumbsLink
          asChild
          current={current}
          disabled={disabled}
          truncate={truncate}
          color={resolvedAccentColor}
          highContrast={highContrast}
          onClick={onClick}
        >
          {children}
        </BreadcrumbsLink>
      );
    } else if (current && !href) {
      itemContent = (
        <span
          aria-current="page"
          style={context.slotStyles?.current}
          className={classNames(
            'rt-BreadcrumbsCurrent',
            truncate && 'rt-BreadcrumbsTruncate',
            context.slotClassNames?.current,
          )}
        >
          {icon && (
            <span className="rt-BreadcrumbsItemIcon" aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="rt-BreadcrumbsItemText">{children}</span>
        </span>
      );
    } else {
      itemContent = (
        <BreadcrumbsLink
          href={href}
          current={current}
          disabled={disabled}
          truncate={truncate}
          color={resolvedAccentColor}
          highContrast={highContrast}
          onClick={onClick}
        >
          {icon && (
            <span className="rt-BreadcrumbsItemIcon" aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="rt-BreadcrumbsItemText">{children}</span>
        </BreadcrumbsLink>
      );
    }

    return (
      <li
        data-current={current || undefined}
        data-disabled={disabled || undefined}
        data-accent-color={resolvedAccentColor || undefined}
        data-custom-color={resolvedCustomColor ? 'true' : undefined}
        data-custom-text-color={textColorProp || context.textColor ? 'true' : undefined}
        data-custom-border-color={borderColorProp || context.borderColor ? 'true' : undefined}
        data-radius={radius}
        {...liProps}
        ref={forwardedRef}
        style={itemStyle}
        className={classNames('rt-BreadcrumbsItem', context.slotClassNames?.item, className)}
      >
        {!hideSeparator && <BreadcrumbsSeparator />}
        {itemContent}
      </li>
    );
  },
);
BreadcrumbsItem.displayName = 'Breadcrumbs.Item';

type BreadcrumbsLinkElement = React.ElementRef<'a'>;
type BreadcrumbsLinkOwnProps = GetPropDefTypes<typeof breadcrumbsLinkPropDefs>;

interface BreadcrumbsLinkProps
  extends ComponentPropsWithout<'a', RemovedProps>, Omit<BreadcrumbsLinkOwnProps, 'color'> {
  color?: BreadcrumbsColorValue;
  customColor?: string;
}

const BreadcrumbsLink = React.forwardRef<BreadcrumbsLinkElement, BreadcrumbsLinkProps>(
  (props, forwardedRef) => {
    const context = useBreadcrumbsContext('Breadcrumbs.Link');
    const {
      asChild = false,
      current = false,
      disabled = false,
      underline = context.underline,
      truncate = context.truncate,
      color: colorProp,
      customColor: customColorProp,
      highContrast = context.highContrast,
      weight = context.weight,
      className,
      style,
      children,
      href,
      onClick,
      ...linkProps
    } = props;

    const accentColor = resolveAccentColor(colorProp) ?? context.color;
    const customColor = resolveCustomColor(colorProp, customColorProp) ?? context.customColor;

    const { className: extractedClassName, ...restLinkProps } = extractProps(
      {
        ...linkProps,
        underline,
        highContrast,
        weight,
        className,
      },
      {
        underline: breadcrumbsLinkPropDefs.underline,
        highContrast: breadcrumbsLinkPropDefs.highContrast,
        weight: breadcrumbsLinkPropDefs.weight,
      },
    );

    const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
      if (disabled) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    const Comp = asChild ? Slot.Root : 'a';

    return (
      <Comp
        {...restLinkProps}
        ref={forwardedRef}
        href={disabled ? undefined : href}
        aria-current={current ? 'page' : undefined}
        aria-disabled={disabled || undefined}
        data-disabled={disabled || undefined}
        data-accent-color={accentColor || undefined}
        data-custom-color={customColor ? 'true' : undefined}
        style={{
          ...context.slotStyles?.link,
          ...(current ? context.slotStyles?.current : undefined),
          ...style,
        }}
        className={classNames(
          'rt-reset',
          'rt-BreadcrumbsLink',
          current && 'rt-BreadcrumbsCurrent',
          truncate && !current && 'rt-BreadcrumbsTruncate',
          extractedClassName,
          context.slotClassNames?.link,
          current && context.slotClassNames?.current,
        )}
        onClick={handleClick}
      >
        {children}
      </Comp>
    );
  },
);
BreadcrumbsLink.displayName = 'Breadcrumbs.Link';

type BreadcrumbsSeparatorElement = React.ElementRef<'span'>;
interface BreadcrumbsSeparatorProps extends ComponentPropsWithout<'span', RemovedProps> {}

const BreadcrumbsSeparator = React.forwardRef<
  BreadcrumbsSeparatorElement,
  BreadcrumbsSeparatorProps
>(({ className, style, children, ...props }, forwardedRef) => {
  const context = useBreadcrumbsContext('Breadcrumbs.Separator');
  const content = children ?? renderSeparatorContent(context.separator);

  return (
    <span
      aria-hidden="true"
      {...props}
      ref={forwardedRef}
      style={{ ...context.slotStyles?.separator, ...style }}
      className={classNames(
        'rt-BreadcrumbsSeparator',
        context.slotClassNames?.separator,
        className,
      )}
    >
      {content}
    </span>
  );
});
BreadcrumbsSeparator.displayName = 'Breadcrumbs.Separator';

interface CollapsedBreadcrumbInfo {
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

interface BreadcrumbsEllipsisProps {
  collapsedItems?: CollapsedBreadcrumbInfo[];
  responsiveOnly?: boolean;
  onExpand?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const BreadcrumbsEllipsis: React.FC<BreadcrumbsEllipsisProps> = ({
  collapsedItems = [],
  responsiveOnly = false,
  onExpand,
  className,
  style,
  children,
}) => {
  const context = useBreadcrumbsContext('Breadcrumbs.Ellipsis');

  const triggerButton = (
    <button
      type="button"
      aria-label={context.ellipsisLabel}
      onClick={onExpand}
      style={{ ...context.slotStyles?.ellipsis, ...style }}
      className={classNames(
        'rt-reset',
        'rt-BreadcrumbsEllipsisButton',
        context.slotClassNames?.ellipsis,
        className,
      )}
    >
      {children ?? '…'}
    </button>
  );

  return (
    <li
      data-responsive-ellipsis={responsiveOnly ? 'true' : undefined}
      className="rt-BreadcrumbsItem rt-BreadcrumbsEllipsisItem"
    >
      <BreadcrumbsSeparator />
      {onExpand || collapsedItems.length === 0 ? (
        triggerButton
      ) : (
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>{triggerButton}</DropdownMenu.Trigger>
          <DropdownMenu.Content size="1" color={context.color}>
            {collapsedItems.map((item, idx) =>
              item.href && !item.disabled ? (
                <DropdownMenu.Item key={idx} asChild>
                  <a href={item.href} onClick={item.onClick}>
                    {item.icon}
                    {item.label}
                  </a>
                </DropdownMenu.Item>
              ) : (
                <DropdownMenu.Item
                  key={idx}
                  disabled={item.disabled}
                  onSelect={(event) => {
                    if (item.onClick) {
                      item.onClick(event as unknown as React.MouseEvent<HTMLAnchorElement>);
                    }
                  }}
                >
                  {item.icon}
                  {item.label}
                </DropdownMenu.Item>
              ),
            )}
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      )}
    </li>
  );
};
BreadcrumbsEllipsis.displayName = 'Breadcrumbs.Ellipsis';

function extractCollapsedItemInfo(node: React.ReactNode): CollapsedBreadcrumbInfo {
  if (!React.isValidElement<Record<string, unknown>>(node)) {
    return { label: node };
  }
  const props = node.props;
  const href = typeof props.href === 'string' ? props.href : undefined;
  const icon = props.icon as React.ReactNode | undefined;
  const disabled = Boolean(props.disabled);
  const onClick = props.onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined;

  if (href || typeof props.children === 'string') {
    return {
      label: props.children as React.ReactNode,
      href,
      icon,
      disabled,
      onClick,
    };
  }

  // Handle nested <Breadcrumbs.Link> or <NextLink> inside <Breadcrumbs.Item>
  const nestedChildren = React.Children.toArray(props.children as React.ReactNode);
  for (const child of nestedChildren) {
    if (React.isValidElement<Record<string, unknown>>(child)) {
      const childHref = typeof child.props.href === 'string' ? child.props.href : undefined;
      if (childHref || child.props.children) {
        return {
          label: (child.props.children as React.ReactNode) ?? (props.children as React.ReactNode),
          href: childHref ?? href,
          icon,
          disabled,
          onClick:
            (child.props.onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined) ??
            onClick,
        };
      }
    }
  }

  return {
    label: props.children as React.ReactNode,
    href,
    icon,
    disabled,
    onClick,
  };
}

function renderSeparatorContent(separator: BreadcrumbsSeparatorValue): React.ReactNode {
  switch (separator) {
    case 'slash':
      return '/';
    case 'arrow':
      return '→';
    case 'dot':
      return '•';
    case 'chevron':
      return (
        <svg
          width="12"
          height="12"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="rt-BreadcrumbsChevronIcon"
        >
          <path
            d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      );
    default:
      return separator;
  }
}

export {
  BreadcrumbsRoot as Root,
  BreadcrumbsList as List,
  BreadcrumbsItem as Item,
  BreadcrumbsLink as Link,
  BreadcrumbsSeparator as Separator,
  BreadcrumbsEllipsis as Ellipsis,
};
export type {
  BreadcrumbsRootProps as RootProps,
  BreadcrumbsListProps as ListProps,
  BreadcrumbsItemProps as ItemProps,
  BreadcrumbsLinkProps as LinkProps,
  BreadcrumbsSeparatorProps as SeparatorProps,
  BreadcrumbsEllipsisProps as EllipsisProps,
  BreadcrumbItemData,
  BreadcrumbsColorValue,
  BreadcrumbsSeparatorPreset,
  BreadcrumbsSeparatorValue,
  BreadcrumbsSlotClassNames,
  BreadcrumbsSlotStyles,
};
