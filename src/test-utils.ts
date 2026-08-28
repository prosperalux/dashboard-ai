import { screen } from '@testing-library/react';

/**
 * Mock data generators for testing
 */
export const createMockActivity = (overrides = {}) => ({
  id: Math.random().toString(36).substr(2, 9),
  description: 'Test activity',
  timestamp: new Date(),
  type: 'info' as const,
  ...overrides,
});

export const createMockMetric = (overrides = {}) => ({
  label: 'Test Metric',
  value: '100',
  trend: '+5%',
  ...overrides,
});

/**
 * Test helpers
 */
export const getMetricCard = (label: string) => {
  return screen.getByText(label).closest('[class*="metric-card"]');
};

export const getNavItem = (label: string) => {
  return screen.getByText(label).closest('[class*="nav-item"]');
};

export const getDateRangeButton = (label: string) => {
  return screen.getByText(label).closest('button');
};
