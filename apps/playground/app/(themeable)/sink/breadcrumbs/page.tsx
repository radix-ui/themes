'use client';

import * as React from 'react';
import NextLink from 'next/link';
import { CaretRightIcon, FileTextIcon, HomeIcon, LayersIcon } from '@radix-ui/react-icons';
import {
  Box,
  Breadcrumbs,
  BreadcrumbsCustomizer,
  Card,
  Code,
  Flex,
  Grid,
  Heading,
  Table,
  Text,
} from '@radix-ui/themes';
import { breadcrumbsRootPropDefs, separatorPresets } from '@radix-ui/themes/props';
import { DocsSection, DocsSectionBody, DocsSectionHeading } from '../docs-section';

import type { BreadcrumbsCustomizerConfig } from '@radix-ui/themes';

export default function BreadcrumbsPage() {
  const [config, setConfig] = React.useState<BreadcrumbsCustomizerConfig>({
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
  });

  const activeHexColor = config.customColor.trim() || undefined;
  const activeTextColor = config.textColor.trim() || undefined;
  const activeCurrentColor = config.activeTextColor.trim() || undefined;
  const activeBorderColor = config.borderColor.trim() || undefined;
  const activeSeparatorColor = config.separatorColor.trim() || undefined;
  const resolvedColor = config.color === 'custom' ? activeHexColor || 'violet' : config.color;

  return (
    <DocsSection>
      <Flex align="center" gap="3" wrap="wrap">
        <DocsSectionHeading>Breadcrumbs</DocsSectionHeading>
      </Flex>
      <DocsSectionBody>
        <Flex direction="column" gap="7">
          <Text size="3" color="gray">
            Semantic <Code>&lt;nav&gt;</Code> + <Code>&lt;ol&gt;</Code> breadcrumb trail with
            responsive middle-item collapse, interactive ellipsis dropdown or inline expansion,
            custom separators, <Code>asChild</Code> Next.js links, bar/chip/plain variants, and
            custom hex color support.
          </Text>

          {/* Reusable Interactive Customizer */}
          <BreadcrumbsCustomizer config={config} onConfigChange={setConfig} />

          {/* Variants & Sizes */}
          <Flex direction="column" gap="3">
            <Heading size="5">Variants &amp; High Contrast</Heading>
            <Table.Root variant="surface">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell>Variant</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Default</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>High Contrast</Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {breadcrumbsRootPropDefs.variant.values.map((v) => (
                  <Table.Row key={v}>
                    <Table.RowHeaderCell>{v}</Table.RowHeaderCell>
                    <Table.Cell>
                      <Breadcrumbs.Root
                        variant={v}
                        color={resolvedColor}
                        customColor={activeHexColor}
                        textColor={activeTextColor}
                        activeTextColor={activeCurrentColor}
                        borderColor={activeBorderColor}
                        separatorColor={activeSeparatorColor}
                        items={[
                          { label: 'Home', href: '#home' },
                          { label: 'Library', href: '#library' },
                          { label: 'Components', href: '#components' },
                          { label: 'Breadcrumbs' },
                        ]}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <Breadcrumbs.Root
                        variant={v}
                        color={resolvedColor}
                        customColor={activeHexColor}
                        textColor={activeTextColor}
                        activeTextColor={activeCurrentColor}
                        borderColor={activeBorderColor}
                        separatorColor={activeSeparatorColor}
                        highContrast
                        items={[
                          { label: 'Home', href: '#home' },
                          { label: 'Library', href: '#library' },
                          { label: 'Components', href: '#components' },
                          { label: 'Breadcrumbs' },
                        ]}
                      />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Flex>

          {/* Sizes & Separators */}
          <Grid columns={{ initial: '1', md: '2' }} gap="4">
            <Card size="2">
              <Flex direction="column" gap="3">
                <Text size="2" weight="bold">
                  Sizes (1 – 4)
                </Text>
                {breadcrumbsRootPropDefs.size.values.map((s) => (
                  <Flex key={s} align="center" gap="3" wrap="wrap">
                    <Box width="52px">
                      <Text size="1" color="gray">
                        size {s}
                      </Text>
                    </Box>
                    <Breadcrumbs.Root
                      size={s}
                      color={resolvedColor}
                      customColor={activeHexColor}
                      items={[
                        { label: 'Docs', href: '#docs' },
                        { label: 'Themes', href: '#themes' },
                        { label: 'Breadcrumbs' },
                      ]}
                    />
                  </Flex>
                ))}
              </Flex>
            </Card>

            <Card size="2">
              <Flex direction="column" gap="3">
                <Text size="2" weight="bold">
                  Built-in &amp; Custom Separators
                </Text>
                {separatorPresets.map((sep) => (
                  <Flex key={sep} align="center" gap="3" wrap="wrap">
                    <Box width="64px">
                      <Text size="1" color="gray">
                        {sep}
                      </Text>
                    </Box>
                    <Breadcrumbs.Root
                      separator={sep}
                      color={resolvedColor}
                      customColor={activeHexColor}
                      items={[
                        { label: 'App', href: '#app' },
                        { label: 'Settings', href: '#settings' },
                        { label: 'Security' },
                      ]}
                    />
                  </Flex>
                ))}
                <Flex align="center" gap="3" wrap="wrap">
                  <Box width="64px">
                    <Text size="1" color="gray">
                      custom icon
                    </Text>
                  </Box>
                  <Breadcrumbs.Root
                    separator={<CaretRightIcon />}
                    color={resolvedColor}
                    customColor={activeHexColor}
                    items={[
                      { label: 'App', href: '#app' },
                      { label: 'Billing', href: '#billing' },
                      { label: 'Invoices' },
                    ]}
                  />
                </Flex>
              </Flex>
            </Card>
          </Grid>

          {/* Responsive Collapse, asChild NextLink & Slot Styles */}
          <Flex direction="column" gap="3">
            <Heading size="5">
              Responsive Collapse, <Code>asChild</Code> Links &amp; Hex Customization
            </Heading>
            <Grid columns={{ initial: '1', md: '2' }} gap="4">
              <Card size="2">
                <Flex direction="column" gap="3">
                  <Text size="2" weight="bold">
                    Responsive Collapse + Ellipsis Dropdown Menu
                  </Text>
                  <Text size="1" color="gray">
                    Middle levels collapse behind the <Code>…</Code> menu when{' '}
                    <Code>maxItems=&#123;3&#125;</Code> or <Code>collapse=&quot;middle&quot;</Code>.
                  </Text>
                  <Breadcrumbs.Root
                    maxItems={3}
                    itemsBeforeCollapse={1}
                    itemsAfterCollapse={2}
                    variant="soft"
                    color={resolvedColor}
                    customColor={activeHexColor}
                    items={[
                      { label: 'Root', href: '#root', icon: <HomeIcon /> },
                      { label: 'Organization', href: '#org' },
                      { label: 'Engineering', href: '#eng' },
                      { label: 'Platform', href: '#platform' },
                      { label: 'Permissions' },
                    ]}
                  />
                </Flex>
              </Card>

              <Card size="2">
                <Flex direction="column" gap="3">
                  <Text size="2" weight="bold">
                    Composable <Code>asChild</Code> (Next.js Link) + Icons
                  </Text>
                  <Text size="1" color="gray">
                    Uses <Code>Breadcrumbs.Link asChild</Code> with <Code>NextLink</Code> and inline{' '}
                    <Code>Breadcrumbs.Item</Code>.
                  </Text>
                  <Breadcrumbs.Root variant="surface" radius="full" color="teal" separator="slash">
                    <Breadcrumbs.List>
                      <Breadcrumbs.Item icon={<HomeIcon />}>
                        <Breadcrumbs.Link asChild>
                          <NextLink href="/sink">Kitchen Sink</NextLink>
                        </Breadcrumbs.Link>
                      </Breadcrumbs.Item>
                      <Breadcrumbs.Item icon={<LayersIcon />}>
                        <Breadcrumbs.Link asChild>
                          <NextLink href="/sink/pagination">Pagination</NextLink>
                        </Breadcrumbs.Link>
                      </Breadcrumbs.Item>
                      <Breadcrumbs.Item icon={<FileTextIcon />} current>
                        Breadcrumbs
                      </Breadcrumbs.Item>
                    </Breadcrumbs.List>
                  </Breadcrumbs.Root>
                </Flex>
              </Card>

              <Card size="2">
                <Flex direction="column" gap="3">
                  <Text size="2" weight="bold">
                    Long Label Truncation &amp; Horizontal Scroll
                  </Text>
                  <Breadcrumbs.Root
                    truncate
                    maxItemWidth="120px"
                    wrap="scroll"
                    variant="bar"
                    color={resolvedColor}
                    items={[
                      { label: 'Enterprise Workspace Root', href: '#1' },
                      { label: 'Quarterly Product Analytics', href: '#2' },
                      { label: 'Customer Retention Cohort', href: '#3' },
                      { label: '2026 Summary Report' },
                    ]}
                  />
                </Flex>
              </Card>

              <Card size="2">
                <Flex direction="column" gap="3">
                  <Text size="2" weight="bold">
                    Custom Hex Colors &amp; <Code>style</Code> CSS Variables
                  </Text>
                  <Breadcrumbs.Root
                    variant="outline"
                    radius="full"
                    color="#6366f1"
                    textColor="#a5b4fc"
                    activeTextColor="#ffffff"
                    borderColor="#4f46e5"
                    separatorColor="#818cf8"
                    items={[
                      { label: 'Console', href: '#console' },
                      { label: 'Deployments', href: '#deployments' },
                      { label: 'Production' },
                    ]}
                  />
                  <Breadcrumbs.Root
                    variant="soft"
                    style={
                      {
                        '--breadcrumbs-custom-color': '#ec4899',
                        '--breadcrumbs-text-color': '#f9a8d4',
                        '--breadcrumbs-active-text-color': '#fdf2f8',
                        '--breadcrumbs-separator-color': '#f472b6',
                      } as React.CSSProperties
                    }
                    items={[
                      { label: 'Themes', href: '#themes' },
                      { label: 'Tokens', href: '#tokens' },
                      { label: 'Colors' },
                    ]}
                  />
                </Flex>
              </Card>
            </Grid>
          </Flex>
        </Flex>
      </DocsSectionBody>
    </DocsSection>
  );
}
