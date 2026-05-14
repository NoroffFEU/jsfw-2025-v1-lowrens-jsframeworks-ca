import { Card } from "@/components/ui/Card";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card className="p-8 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-3 text-sm text-muted">{description}</p>
    </Card>
  );
}
