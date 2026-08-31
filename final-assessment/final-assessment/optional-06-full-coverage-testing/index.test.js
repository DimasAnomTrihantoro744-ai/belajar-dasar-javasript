import { test, expect } from 'bun:test';
import sum from './index.js';

test('menjumlahkan dua angka positif', () => {
  expect(sum(2, 3)).toBe(5);
});

test('mengembalikan 0 jika a bukan angka', () => {
  expect(sum('2', 3)).toBe(0);
});

test('mengembalikan 0 jika b bukan angka', () => {
  expect(sum(2, '3')).toBe(0);
});

test('mengembalikan 0 jika a negatif', () => {
  expect(sum(-2, 3)).toBe(0);
});

test('mengembalikan 0 jika b negatif', () => {
  expect(sum(2, -3)).toBe(0);
});