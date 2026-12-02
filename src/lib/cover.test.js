import { AVATAR_PALETTE, avatarColor, COVER_PALETTE, coverSpec } from './cover';

/** WCAG contrast ratio of white text on a #RRGGBB background. */
function contrastWithWhite(hex) {
  const channel = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
  return 1.05 / (luminance + 0.05);
}

describe('coverSpec', () => {
  it('picks the palette by id mod 6 and the pattern by id mod 4', () => {
    expect(coverSpec(20, 'Road Trip')).toEqual({
      base: COVER_PALETTE[2][0],
      ink: COVER_PALETTE[2][1],
      pattern: 'rings',
      letter: 'R',
    });
    expect(coverSpec(21, 'x').pattern).toBe('stripes');
    expect(coverSpec(22, 'x').pattern).toBe('quarter');
    expect(coverSpec(23, 'x').pattern).toBe('dots');
  });

  it('is deterministic', () => {
    expect(coverSpec(42, 'Rainy Day')).toEqual(coverSpec(42, 'Rainy Day'));
  });

  it('copes with missing names and ids', () => {
    expect(coverSpec(undefined, '').letter).toBe('?');
    expect(coverSpec('abc', 'night').letter).toBe('N');
  });
});

describe('avatarColor', () => {
  it('is stable for a username and comes from the palette', () => {
    const color = avatarColor('ana.garcia');
    expect(color).toBe(avatarColor('ana.garcia'));
    expect(AVATAR_PALETTE).toContain(color);
  });

  it('gives white initials at least 4.5:1 on every color', () => {
    for (const color of AVATAR_PALETTE) {
      expect(contrastWithWhite(color), color).toBeGreaterThanOrEqual(4.5);
    }
  });
});
