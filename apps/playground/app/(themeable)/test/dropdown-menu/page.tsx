'use client';

import { Box, Button, DropdownMenu, Popover } from '@radix-ui/themes';

export default function Test() {
  return (
    <Box p="4">
      <Popover.Root>
        <Popover.Trigger>
          <Button>Open popover</Button>
        </Popover.Trigger>
        <Popover.Content>
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger>
              <Button>Open menu</Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item>Edit</DropdownMenu.Item>
              <DropdownMenu.Item>Delete</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Popover.Content>
      </Popover.Root>
    </Box>
  );
}
