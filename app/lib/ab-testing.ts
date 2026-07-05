// app/lib/ab-testing.ts

'use client';

export const AB_TESTS = {
  komodPrice: {
    id: 'komod_price_test',
    variants: {
      A: { price: 28, label: 'Контроль' },
      B: { price: 32, label: '+14%' },
      C: { price: 24, label: '-14%' },
    },
    defaultVariant: 'A',
    duration: 30,
    minUsers: 100,
  },
  stolPrice: {
    id: 'stol_price_test',
    variants: {
      A: { price: 35, label: 'Контроль' },
      B: { price: 40, label: '+14%' },
      C: { price: 30, label: '-14%' },
    },
    defaultVariant: 'A',
    duration: 30,
    minUsers: 100,
  },
  tumbaPrice: {
    id: 'tumba_price_test',
    variants: {
      A: { price: 32, label: 'Контроль' },
      B: { price: 36, label: '+12%' },
      C: { price: 28, label: '-12%' },
    },
    defaultVariant: 'A',
    duration: 30,
    minUsers: 100,
  },
} as const;

export type TestId = keyof typeof AB_TESTS;
export type VariantId = 'A' | 'B' | 'C';

// Флаг для проверки, что мы в браузере
const isBrowser = typeof window !== 'undefined';

export function getVariant(testId: TestId): VariantId {
  // Если мы не в браузере — возвращаем вариант по умолчанию
  if (!isBrowser) {
    return AB_TESTS[testId].defaultVariant as VariantId;
  }

  const storageKey = `ab_test_${testId}`;
  const stored = localStorage.getItem(storageKey);

  if (stored && stored in AB_TESTS[testId].variants) {
    return stored as VariantId;
  }

  const variants = Object.keys(AB_TESTS[testId].variants) as VariantId[];
  const randomIndex = Math.floor(Math.random() * variants.length);
  const selected = variants[randomIndex];

  localStorage.setItem(storageKey, selected);
  return selected;
}

export function getPrice(testId: TestId, basePrice: number): number {
  // Если мы не в браузере — возвращаем базовую цену
  if (!isBrowser) {
    return basePrice;
  }

  const variant = getVariant(testId);
  const testConfig = AB_TESTS[testId];

  if (!testConfig) return basePrice;

  const testStartDate = localStorage.getItem(`ab_test_${testId}_start`);
  if (testStartDate) {
    const daysSinceStart = (Date.now() - parseInt(testStartDate)) / (1000 * 60 * 60 * 24);
    if (daysSinceStart > testConfig.duration) {
      return basePrice;
    }
  } else {
    localStorage.setItem(`ab_test_${testId}_start`, String(Date.now()));
  }

  const variantData = testConfig.variants[variant];
  if (variantData && variantData.price) {
    return variantData.price;
  }

  return basePrice;
}

export function getTestInfo(testId: TestId) {
  // Если мы не в браузере — возвращаем информацию по умолчанию
  if (!isBrowser) {
    const defaultVariant = AB_TESTS[testId].defaultVariant as VariantId;
    const defaultData = AB_TESTS[testId].variants[defaultVariant];
    return {
      testId,
      variant: defaultVariant,
      label: defaultData.label,
      price: defaultData.price,
    };
  }

  const variant = getVariant(testId);
  const testConfig = AB_TESTS[testId];
  const variantData = testConfig.variants[variant];

  return {
    testId,
    variant,
    label: variantData.label,
    price: variantData.price,
  };
}

export function trackTestConversion(testId: TestId, event: 'view' | 'purchase' | 'cart') {
  if (!isBrowser) return;

  const testInfo = getTestInfo(testId);

  if (window.gtag) {
    window.gtag('event', 'ab_test_conversion', {
      test_id: testId,
      variant: testInfo.variant,
      event_type: event,
      price: testInfo.price,
      label: testInfo.label,
    });
  }

  if ((window as any).ym) {
    (window as any).ym(process.env.NEXT_PUBLIC_YM_COUNTER_ID, 'reachGoal', 'ab_test_conversion', {
      test_id: testId,
      variant: testInfo.variant,
      event_type: event,
    });
  }
}