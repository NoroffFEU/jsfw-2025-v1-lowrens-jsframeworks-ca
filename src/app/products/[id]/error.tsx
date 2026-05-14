"use client";

import { Container } from "@/components/layout/Container";
import { ErrorMessage } from "@/components/ui/ErrorMessage";

export default function ProductErrorPage() {
  return (
    <Container>
      <ErrorMessage message="Something went wrong while loading this product." />
    </Container>
  );
}
