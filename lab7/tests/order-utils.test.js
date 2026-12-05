import { describe, expect, test } from 'vitest';
import {
  calculateOrderTotal,
  calculateOrderWithDelivery,
} from '../src/order-utils.js';

describe('Order utils', () => {
  test('calculates order total', () => {
    const price = 100;
    const quantity = 3;

    const result = calculateOrderTotal(price, quantity);

    expect(result).toBe(300);
  });

  test('adds shipping cost to order total', () => {
    const total = 300;
    const shippingCost = 100;

    const result = calculateOrderWithDelivery(total, shippingCost);

    expect(result).toBe(400);
  });
});