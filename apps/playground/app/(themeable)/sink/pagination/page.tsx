'use client';

import * as React from 'react';
import {
  Badge,
  Box,
  Card,
  Flex,
  Grid,
  Heading,
  Pagination,
  PaginationCustomizer,
  Table,
  Text,
} from '@radix-ui/themes';
import { paginationRootPropDefs } from '@radix-ui/themes/props';
import { DocsSection, DocsSectionBody, DocsSectionHeading } from '../docs-section';

import type { PaginationCustomizerConfig } from '@radix-ui/themes';

const SAMPLE_RECORDS = Array.from({ length: 64 }, (_, index) => {
  const id = index + 1;
  const roles = ['Admin', 'Maintainer', 'Contributor', 'Viewer'] as const;
  const statuses = ['Active', 'Invited', 'Paused'] as const;
  return {
    id,
    name: `Member ${String(id).padStart(2, '0')}`,
    email: `member${id}@radix-example.dev`,
    role: roles[index % roles.length],
    status: statuses[index % statuses.length],
  };
});

export default function PaginationPage() {
  const [config, setConfig] = React.useState<PaginationCustomizerConfig>({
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
  });

  const activeHexColor = config.customColor.trim() || undefined;
  const activeTextColor = config.textColor.trim() || undefined;
  const activeBorderColor = config.borderColor.trim() || undefined;
  const resolvedShowcaseColor =
    config.color === 'custom' ? activeHexColor || 'violet' : config.color;
  const badgeColor = config.color === 'custom' ? 'gray' : config.color;

  const [tablePage, setTablePage] = React.useState(1);
  const [tablePageSize, setTablePageSize] = React.useState(5);

  const tableSlice = React.useMemo(() => {
    const start = (tablePage - 1) * tablePageSize;
    return SAMPLE_RECORDS.slice(start, start + tablePageSize);
  }, [tablePage, tablePageSize]);

  return (
    <DocsSection>
      <Flex align="center" gap="3" wrap="wrap">
        <DocsSectionHeading>Pagination</DocsSectionHeading>
        <Badge color={badgeColor} variant="soft" size="2">
          Responsive &amp; Customizable
        </Badge>
      </Flex>
      <DocsSectionBody>
        <Flex direction="column" gap="7">
          <Text size="3" color="gray">
            Accessible, responsive pagination with controlled/uncontrolled state, composable
            subcomponents, slot-level styling, attached bar mode, and a reusable{' '}
            <PaginationCustomizerSummary /> component.
          </Text>

          {/* Reusable Interactive Customizer Component */}
          <PaginationCustomizer config={config} onConfigChange={setConfig} />

          {/* Data Table Integration */}
          <Flex direction="column" gap="3">
            <Heading size="5">Data Table Integration</Heading>
            <Card size="2">
              <Flex direction="column" gap="4">
                <Table.Root variant="surface">
                  <Table.Header>
                    <Table.Row>
                      <Table.ColumnHeaderCell>ID</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Member</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {tableSlice.map((row) => (
                      <Table.Row key={row.id}>
                        <Table.RowHeaderCell>#{row.id}</Table.RowHeaderCell>
                        <Table.Cell>{row.name}</Table.Cell>
                        <Table.Cell>{row.email}</Table.Cell>
                        <Table.Cell>{row.role}</Table.Cell>
                        <Table.Cell>
                          <Badge
                            color={
                              row.status === 'Active'
                                ? 'green'
                                : row.status === 'Invited'
                                  ? 'blue'
                                  : 'gray'
                            }
                            variant="soft"
                          >
                            {row.status}
                          </Badge>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>

                <Pagination.Root
                  page={tablePage}
                  onPageChange={setTablePage}
                  totalItems={SAMPLE_RECORDS.length}
                  pageSize={tablePageSize}
                  onPageSizeChange={setTablePageSize}
                  pageSizeOptions={[5, 10, 20]}
                  size={{ initial: '1', sm: '2' }}
                  layout={{ initial: 'compact', sm: 'full' }}
                  color={resolvedShowcaseColor}
                  customColor={activeHexColor}
                  textColor={activeTextColor}
                  borderColor={activeBorderColor}
                  variant="soft"
                  activeVariant="solid"
                  justify="between"
                  showSummary
                  showPageSize
                  showJumpTo
                />
              </Flex>
            </Card>
          </Flex>

          {/* Sizes & Attached Variants */}
          <Flex direction="column" gap="3">
            <Heading size="5">Sizes &amp; Attached Bar</Heading>
            <Table.Root variant="surface">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell>Size</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Standard</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Attached Bar</Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {paginationRootPropDefs.size.values.map((s) => (
                  <Table.Row key={s}>
                    <Table.RowHeaderCell>size {s}</Table.RowHeaderCell>
                    <Table.Cell>
                      <Pagination.Root
                        defaultPage={3}
                        totalPages={12}
                        size={s}
                        color={resolvedShowcaseColor}
                        customColor={activeHexColor}
                        textColor={activeTextColor}
                        borderColor={activeBorderColor}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <Pagination.Root
                        defaultPage={3}
                        totalPages={12}
                        size={s}
                        attached
                        variant="outline"
                        color={resolvedShowcaseColor}
                        customColor={activeHexColor}
                        textColor={activeTextColor}
                        borderColor={activeBorderColor}
                      />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Flex>

          {/* Variants & High Contrast */}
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
                {paginationRootPropDefs.variant.values.map((v) => (
                  <Table.Row key={v}>
                    <Table.RowHeaderCell>{v}</Table.RowHeaderCell>
                    <Table.Cell>
                      <Pagination.Root
                        defaultPage={4}
                        totalPages={10}
                        variant={v}
                        activeVariant={v === 'ghost' ? 'soft' : 'solid'}
                        color={resolvedShowcaseColor}
                        customColor={activeHexColor}
                        textColor={activeTextColor}
                        borderColor={activeBorderColor}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <Pagination.Root
                        defaultPage={4}
                        totalPages={10}
                        variant={v}
                        activeVariant={v === 'ghost' ? 'soft' : 'solid'}
                        color={resolvedShowcaseColor}
                        customColor={activeHexColor}
                        textColor={activeTextColor}
                        borderColor={activeBorderColor}
                        highContrast
                      />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Flex>

          {/* Composable & Slot Customization */}
          <Flex direction="column" gap="3">
            <Heading size="5">Composable UI &amp; Slot Style Customization</Heading>
            <Grid columns={{ initial: '1', md: '2' }} gap="4">
              <Card size="2">
                <Flex direction="column" gap="3">
                  <Text size="2" weight="bold">
                    Custom Composed Layout (Links + Labels + Pill)
                  </Text>
                  <Pagination.Root
                    defaultPage={5}
                    totalPages={20}
                    radius="full"
                    color="teal"
                    variant="ghost"
                    activeVariant="soft"
                    hrefBuilder={(p) => `#page-${p}`}
                    justify="between"
                  >
                    <Pagination.Summary>
                      {({ currentPage, totalPages }) => (
                        <Badge color="teal" variant="surface">
                          Page {currentPage} / {totalPages}
                        </Badge>
                      )}
                    </Pagination.Summary>
                    <Pagination.List>
                      <Pagination.Previous showLabel />
                      <Pagination.Pages />
                      <Pagination.Next showLabel />
                    </Pagination.List>
                  </Pagination.Root>
                </Flex>
              </Card>

              <Card size="2">
                <Flex direction="column" gap="3">
                  <Text size="2" weight="bold">
                    Slot{' '}
                    <Text as="span" weight="bold">
                      styles
                    </Text>{' '}
                    &amp; Compact Mode
                  </Text>
                  <Pagination.Root
                    defaultPage={7}
                    totalPages={30}
                    layout="compact"
                    attached
                    variant="surface"
                    color="amber"
                    styles={{
                      navButton: { letterSpacing: '0.02em' },
                      compactStatus: { paddingInline: '12px' },
                    }}
                    style={
                      {
                        '--pagination-item-radius': 'var(--radius-4)',
                      } as React.CSSProperties
                    }
                    justify="between"
                  >
                    <Pagination.List>
                      <Pagination.First />
                      <Pagination.Previous showLabel />
                      <Pagination.Pages />
                      <Pagination.Next showLabel />
                      <Pagination.Last />
                    </Pagination.List>
                    <Pagination.JumpTo />
                  </Pagination.Root>
                </Flex>
              </Card>
            </Grid>

            <Card size="2">
              <Flex direction="column" gap="3">
                <Text size="2" weight="bold">
                  Per-Instance Accent Colors
                </Text>
                <Flex direction="column" gap="3">
                  {(['indigo', 'cyan', 'jade', 'orange', 'crimson', 'gray'] as const).map((c) => (
                    <Flex key={c} align="center" gap="4" wrap="wrap">
                      <Box width="64px">
                        <Text size="2" color="gray">
                          {c}
                        </Text>
                      </Box>
                      <Pagination.Root
                        defaultPage={3}
                        totalPages={8}
                        size="1"
                        color={c}
                        variant="soft"
                        activeVariant="solid"
                        showFirstLast
                      />
                    </Flex>
                  ))}
                </Flex>
              </Flex>
            </Card>

            <Card size="2">
              <Flex direction="column" gap="3">
                <Text size="2" weight="bold">
                  Custom Hex Colors (Props &amp; CSS Variables in style)
                </Text>
                <Flex direction="column" gap="3">
                  <Flex align="center" gap="4" wrap="wrap">
                    <Box width="160px">
                      <Text size="2" color="gray">
                        color=&quot;#6366f1&quot;
                      </Text>
                    </Box>
                    <Pagination.Root
                      defaultPage={3}
                      totalPages={10}
                      size="2"
                      color="#6366f1"
                      textColor="#ffffff"
                      borderColor="#818cf8"
                      variant="outline"
                      activeVariant="solid"
                    />
                  </Flex>
                  <Flex align="center" gap="4" wrap="wrap">
                    <Box width="160px">
                      <Text size="2" color="gray">
                        customColor=&quot;#facc15&quot;
                      </Text>
                    </Box>
                    <Pagination.Root
                      defaultPage={4}
                      totalPages={10}
                      size="2"
                      customColor="#facc15"
                      borderColor="#ca8a04"
                      variant="surface"
                      activeVariant="solid"
                    />
                  </Flex>
                  <Flex align="center" gap="4" wrap="wrap">
                    <Box width="160px">
                      <Text size="2" color="gray">
                        style CSS variables
                      </Text>
                    </Box>
                    <Pagination.Root
                      defaultPage={5}
                      totalPages={10}
                      size="2"
                      variant="soft"
                      activeVariant="solid"
                      style={
                        {
                          '--pagination-custom-color': '#ec4899',
                          '--pagination-text-color': '#fdf2f8',
                          '--pagination-border-color': '#db2777',
                        } as React.CSSProperties
                      }
                    />
                  </Flex>
                </Flex>
              </Flex>
            </Card>
          </Flex>
        </Flex>
      </DocsSectionBody>
    </DocsSection>
  );
}

function PaginationCustomizerSummary() {
  return <code>PaginationCustomizer</code>;
}
