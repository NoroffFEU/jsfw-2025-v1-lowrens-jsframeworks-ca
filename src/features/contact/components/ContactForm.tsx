"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ContactFormErrors, ContactFormValues } from "@/features/contact/types/contact";
import { validateContactForm } from "@/features/contact/utils/contactValidation";

const initialValues: ContactFormValues = {
  fullName: "",
  subject: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  };

  const handleTextareaChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setIsSubmitted(true);
    setValues(initialValues);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="surface-card space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="fullName" className="text-sm font-medium">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            value={values.fullName}
            onChange={handleInputChange}
            aria-invalid={Boolean(errors.fullName)}
            className="min-h-12 w-full rounded-[5px] border border-borderSoft bg-[#fffdfa] px-4"
          />
          {errors.fullName ? <p className="text-sm text-accent">{errors.fullName}</p> : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="text-sm font-medium">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            value={values.subject}
            onChange={handleInputChange}
            aria-invalid={Boolean(errors.subject)}
            className="min-h-12 w-full rounded-[5px] border border-borderSoft bg-[#fffdfa] px-4"
          />
          {errors.subject ? <p className="text-sm text-accent">{errors.subject}</p> : null}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleInputChange}
          aria-invalid={Boolean(errors.email)}
          className="min-h-12 w-full rounded-[5px] border border-borderSoft bg-[#fffdfa] px-4"
        />
        {errors.email ? <p className="text-sm text-accent">{errors.email}</p> : null}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={handleTextareaChange}
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-[5px] border border-borderSoft bg-[#fffdfa] px-4 py-3"
        />
        {errors.message ? <p className="text-sm text-accent">{errors.message}</p> : null}
      </div>

      {isSubmitted ? (
        <div className="rounded-[5px] border border-[rgba(74,122,92,0.16)] bg-[rgba(74,122,92,0.08)] p-4 text-sm text-fg">
          Thanks for your message. We will get back to you soon.
        </div>
      ) : null}

      <Button type="submit">Send message</Button>
    </form>
  );
}
