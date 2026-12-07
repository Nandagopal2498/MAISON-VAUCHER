export function validateName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your name.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return undefined;
}

export function validateIndianPhone(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined; // optional
  const stripped = trimmed.replace(/[\s-]/g, "").replace(/^\+91/, "");
  if (!/^[6-9]\d{9}$/.test(stripped)) {
    return "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }
  return undefined;
}

export function validateMessage(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your message or reference number.";
  if (trimmed.length < 10) {
    return "Message must be at least 10 characters.";
  }
  if (trimmed.length > 1000) {
    return "Message cannot exceed 1000 characters.";
  }
  return undefined;
}
