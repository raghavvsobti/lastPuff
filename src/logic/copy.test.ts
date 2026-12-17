import { dropUnfilled, fill, fillOrDrop } from './copy';

describe('dropUnfilled', () => {
  it('keeps text with no placeholders word for word', () => {
    const text = 'Get tomorrow ready. Buy gum, mints or a snack you like.';
    expect(dropUnfilled(text)).toBe(text);
  });

  it('drops only the sentence that still holds a placeholder', () => {
    expect(dropUnfilled('Follow your plan today. Send [support name] a quick message. Throw away anything left.')).toBe(
      'Follow your plan today. Throw away anything left.',
    );
  });

  it('drops a sentence that ends with a placeholder', () => {
    expect(dropUnfilled('Throw away anything left. Tomorrow morning, do your one thing: [morning thing].')).toBe('Throw away anything left.');
  });

  it('returns an empty string when nothing is left', () => {
    expect(dropUnfilled('Today, clear [place].')).toBe('');
    expect(dropUnfilled('What to say to [support name]')).toBe('');
  });

  it('keeps source tags, which are not placeholders', () => {
    const text = 'Nicotine replacement is an option with their advice [NHS]. Keep it going. [WHO 2023]';
    expect(dropUnfilled(text)).toBe(text);
  });

  it('never splits inside a placeholder that holds a full stop', () => {
    expect(dropUnfilled('First line. Second [advisor to add a source, Beck et al. 1993 is a textbook] line. Third line.')).toBe('First line. Third line.');
  });

  it('handles questions, quotes and text with no final full stop', () => {
    expect(dropUnfilled('Did it change? Tell [support name]! "Do your step first." No stop here')).toBe('Did it change? "Do your step first." No stop here');
  });
});

describe('fillOrDrop', () => {
  it('fills what it knows and drops the rest', () => {
    expect(fillOrDrop('Send [support name] a quick message before [hardest time]. Tomorrow, do this: [morning thing].', { 'support name': 'Sara', 'hardest time': '17:00' })).toBe(
      'Send Sara a quick message before 17:00.',
    );
  });

  it('starts a sentence with a capital letter when a fallback opens it', () => {
    expect(fillOrDrop('Now someone knows. [support name] is now part of your team.', { 'support name': 'someone you trust' })).toBe(
      'Now someone knows. Someone you trust is now part of your team.',
    );
    expect(fillOrDrop('[support name] is ready. Tell [support name] today.', { 'support name': 'someone you trust' })).toBe('Someone you trust is ready. Tell someone you trust today.');
  });

  it('treats an empty value as unfilled', () => {
    expect(fillOrDrop('Keep going. Clear [place] today.', { place: ' ' })).toBe('Keep going.');
  });

  it('never returns a bracketed placeholder, whatever is missing', () => {
    const texts = ['Tell [support name] you are stopping. Tell them one way to help.', 'Today, clear [place]. Move everything.', '[a] [b]. [c]? Fine.'];
    for (const t of texts) expect(fillOrDrop(t, {})).not.toMatch(/\[[^\]]*\]/);
  });

  it('leaves fill() unchanged: unknown placeholders stay for the caller', () => {
    expect(fill('Day [day X] free', {})).toBe('Day [day X] free');
  });
});
