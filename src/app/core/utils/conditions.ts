export const CUSTOMER_TOKEN = '{customer}';
export const FALLBACK_CUSTOMER_LABEL = 'the customer';

export const DEFAULT_CONDITIONS: string[] = [
  `If the payment is not received within 10 days, ${CUSTOMER_TOKEN}'s booking will be cancelled.`,
  `Stamp duty paid by ${CUSTOMER_TOKEN}.`,
  `Gov. valuation 7/12 and Adv fees paid by ${CUSTOMER_TOKEN}.`,
];

const LEGACY_DEFAULTS = [
  'If the payment is not received within 10 days your booking will be cancelled.',
  'Stamp duty paid by the customer.',
  'Gov. valuation 7/12 and Adv fees paid by the customer.',
];

export function fillCustomerName(template: string, customerName: string): string {
  const name = customerName.trim() || FALLBACK_CUSTOMER_LABEL;
  return template.replaceAll(CUSTOMER_TOKEN, name);
}

export function isDefaultConditionText(text: string, index: number): boolean {
  const template = DEFAULT_CONDITIONS[index];
  if (!template) {
    return false;
  }

  const trimmed = text.trim();
  if (
    trimmed === template ||
    trimmed === fillCustomerName(template, '') ||
    trimmed === (LEGACY_DEFAULTS[index] ?? '')
  ) {
    return true;
  }

  const parts = template.split(CUSTOMER_TOKEN);
  if (parts.length !== 2) {
    return trimmed === template;
  }

  const [prefix, suffix] = parts;
  return trimmed.startsWith(prefix) && trimmed.endsWith(suffix) && trimmed.length > prefix.length + suffix.length;
}

export function displayedCondition(text: string, index: number, customerName: string): string {
  if (isDefaultConditionText(text, index)) {
    return fillCustomerName(DEFAULT_CONDITIONS[index], customerName);
  }
  return fillCustomerName(text, customerName);
}

export function conditionValueFromInput(index: number, value: string, customerName: string): string {
  const trimmed = value.trim();
  const template = DEFAULT_CONDITIONS[index];
  if (template && trimmed === fillCustomerName(template, customerName).trim()) {
    return template;
  }
  return value;
}
