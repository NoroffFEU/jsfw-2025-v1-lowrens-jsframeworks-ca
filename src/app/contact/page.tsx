import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/features/contact/components/ContactForm";

export default function ContactPage() {
  return (
    <Container className="space-y-6">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-4xl sm:text-5xl">Contact</h1>
        <p className="text-base leading-7 text-muted">
          Have a question about the project or the products? Send a message through the form below.
        </p>
      </div>
      <ContactForm />
    </Container>
  );
}
