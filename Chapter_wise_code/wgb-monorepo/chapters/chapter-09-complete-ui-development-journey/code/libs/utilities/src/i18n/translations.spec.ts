import { translate } from './translations';

describe('translate', () => {
  it('returns the English string by default', () => {
    expect(translate('nav.transfer')).toBe('Transfer money');
  });

  it('returns the German string when locale is de', () => {
    expect(translate('nav.transfer', 'de')).toBe('Geld überweisen');
  });
});
