import { pipe, groupBy } from './compose';

describe('pipe', () => {
  it('applies functions left to right', () => {
    const addOne = (n: number) => n + 1;
    const double = (n: number) => n * 2;
    const toLabel = (n: number) => `total: ${n}`;

    expect(pipe(addOne, double, toLabel)(4)).toBe('total: 10');
  });
});

describe('groupBy', () => {
  it('groups items by the derived key without mutating the input', () => {
    const items = [
      { id: 1, type: 'debit' as const },
      { id: 2, type: 'credit' as const },
      { id: 3, type: 'debit' as const },
    ];

    const grouped = groupBy(items, (item) => item.type);

    expect(grouped.debit).toHaveLength(2);
    expect(grouped.credit).toHaveLength(1);
    expect(items).toHaveLength(3); // original untouched
  });
});
