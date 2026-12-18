'use client';

import { Container } from '@radix-ui/themes';
import SinkPaginationPage from '../sink/pagination/page';

export default function PaginationRoutePage() {
  return (
    <Container size="4" py="8" px="4">
      <SinkPaginationPage />
    </Container>
  );
}
