// eslint-disable-next-line @typescript-eslint/no-require-imports
const { setGwpAsanOff } = require('../with-gwp-asan-off');

describe('with-gwp-asan-off config plugin', () => {
  it('sets android:gwpAsanMode="never" on <application> and keeps other attributes', () => {
    const manifest = { manifest: { application: [{ $: { 'android:name': '.MainApplication' } }] } };
    const out = setGwpAsanOff(manifest);
    expect(out.manifest.application[0].$).toEqual({ 'android:name': '.MainApplication', 'android:gwpAsanMode': 'never' });
  });
  it('fails loudly without an <application>', () => {
    expect(() => setGwpAsanOff({ manifest: {} })).toThrow();
  });
});
