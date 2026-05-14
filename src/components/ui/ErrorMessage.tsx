interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="rounded-[5px] border border-[rgba(184,93,61,0.18)] bg-[rgba(184,93,61,0.08)] p-4 text-sm text-fg">
      {message}
    </div>
  );
}
