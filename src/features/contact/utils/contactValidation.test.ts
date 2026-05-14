import { validateContactForm } from "@/features/contact/utils/contactValidation";

describe("validateContactForm", () => {
  it("returns errors for invalid fields", () => {
    const result = validateContactForm({
      fullName: "Al",
      subject: "Hi",
      email: "wrong-email",
      message: "Short",
    });

    expect(result.fullName).toBeDefined();
    expect(result.subject).toBeDefined();
    expect(result.email).toBeDefined();
    expect(result.message).toBeDefined();
  });

  it("returns no errors for valid fields", () => {
    const result = validateContactForm({
      fullName: "Alice Doe",
      subject: "Delivery question",
      email: "alice@example.com",
      message: "I would like to know when this product ships.",
    });

    expect(result).toEqual({});
  });
});
