'use client';

import { Container } from '@radix-ui/themes';
import SinkBreadcrumbsPage from '../sink/breadcrumbs/page';

export default function BreadcrumbsRoutePage() {
  return (
    <Container size="4" py="8" px="4">
      <SinkBreadcrumbsPage />
    </Container>
  );
}
