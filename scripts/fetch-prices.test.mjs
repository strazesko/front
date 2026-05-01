import { describe, it, expect } from 'vitest';
import { renderPricesTs } from './fetch-prices.mjs';

describe('renderPricesTs', () => {
  it('renders the expected file shape', () => {
    const out = renderPricesTs({
      effectiveDate: '20.04.2026',
      sourceFile: 'Послуги.xlsx',
      categories: ['Консультації лікарів', 'Пакети послуг'],
      tariffs: [
        {
          code: '111',
          category: 'Консультації лікарів',
          name: 'Консультація лікаря-кардіолога, доктора медичних наук',
          shortName: 'Консультація лікаря-кардіолога, дмн',
          unit: 'послуга',
          price: 870,
          priceWithoutVat: 870,
          vat: null,
          hasVat: false,
        },
      ],
    });

    expect(out).toContain('// AUTO-GENERATED');
    expect(out).toContain('export type Tariff');
    expect(out).toContain('export const TARIFF_EFFECTIVE_DATE = "20.04.2026"');
    expect(out).toContain('export const TARIFF_SOURCE_FILE = "Послуги.xlsx"');
    expect(out).toContain('"Консультації лікарів"');
    expect(out).toContain('"code": "111"');
    expect(out).toContain('"price": 870');
    expect(out).toContain('export const TARIFFS: Tariff[]');
    expect(out).not.toContain('"id"');
  });

  it('orders categories in the order given', () => {
    const out = renderPricesTs({
      effectiveDate: '01.01.2026',
      sourceFile: '',
      categories: ['B', 'A', 'C'],
      tariffs: [],
    });
    const idxA = out.indexOf('"A"');
    const idxB = out.indexOf('"B"');
    const idxC = out.indexOf('"C"');
    expect(idxB).toBeLessThan(idxA);
    expect(idxA).toBeLessThan(idxC);
  });
});

import { fetchAllPrices } from './fetch-prices.mjs';
import { vi } from 'vitest';

describe('fetchAllPrices', () => {
  it('combines paginated tariff responses', async () => {
    const fetchMock = vi.fn();
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: [{ id: 1, name: 'A', order: 0, slug: 'a' }],
        meta: { pagination: { page: 1, pageCount: 1, total: 1 } },
      }),
    });
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: [
          {
            id: 1,
            code: '111',
            name: 'X',
            shortName: 'X',
            unit: 'послуга',
            price: 100,
            priceWithoutVat: 100,
            vat: null,
            hasVat: false,
            category: { id: 1, name: 'A' },
          },
        ],
        meta: { pagination: { page: 1, pageCount: 2, total: 2 } },
      }),
    });
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: [
          {
            id: 2,
            code: '112',
            name: 'Y',
            shortName: 'Y',
            unit: 'послуга',
            price: 200,
            priceWithoutVat: 200,
            vat: null,
            hasVat: false,
            category: { id: 1, name: 'A' },
          },
        ],
        meta: { pagination: { page: 2, pageCount: 2, total: 2 } },
      }),
    });
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: { id: 1, effectiveDate: '2026-04-20', sourceFile: 'Послуги.xlsx' },
      }),
    });

    const result = await fetchAllPrices('http://localhost:1337', fetchMock);

    expect(result.categories).toEqual(['A']);
    expect(result.tariffs).toHaveLength(2);
    expect(result.tariffs[0].code).toBe('111');
    expect(result.tariffs[1].code).toBe('112');
    expect(result.effectiveDate).toBe('20.04.2026');
    expect(result.sourceFile).toBe('Послуги.xlsx');
  });

  it('throws on HTTP error', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 500, text: async () => 'oops' });
    await expect(fetchAllPrices('http://localhost:1337', fetchMock)).rejects.toThrow(/500/);
  });
});
