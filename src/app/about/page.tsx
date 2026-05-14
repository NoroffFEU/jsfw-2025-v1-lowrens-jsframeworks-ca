import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <Container>
      <Card className="max-w-3xl p-8 sm:p-10">
        <h1 className="text-4xl sm:text-5xl">About Thingify</h1>
        <div className="mt-4 space-y-4 text-base leading-7 text-muted">
          <p>Welcome to Thingify, a new little shop with a bit of everything :)</p>
          <p>
            Here you&apos;ll find a mix of practical products, everyday favourites, and small things you maybe didn&apos;t
            know you needed. We want Thingify to feel simple, warm, and easy to browse, whether you are just looking
            around or searching for something specific.
          </p>
          <p>
            It is important to us that you feel welcome here. If you have any questions about our products, your
            order, or anything else, please feel free to contact us. We will be happy to help.
          </p>
        </div>
      </Card>
    </Container>
  );
}
