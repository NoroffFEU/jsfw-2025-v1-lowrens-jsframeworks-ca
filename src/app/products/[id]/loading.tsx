import { Container } from "@/components/layout/Container";
import { LoadingState } from "@/components/ui/LoadingState";

export default function ProductLoadingPage() {
  return (
    <Container>
      <LoadingState label="Loading product..." />
    </Container>
  );
}
