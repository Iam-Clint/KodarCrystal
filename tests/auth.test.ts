import { expect, test } from 'bun:test';
import { hasBuiltBefore, markBuilt } from '../src/lib/auth';

test('build history starts empty and persists after the first build', () => {
  const values = new Map<string, string>();
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      localStorage: {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => { values.set(key, value); },
      },
    },
  });

  try {
    expect(hasBuiltBefore()).toBe(false);
    markBuilt();
    expect(hasBuiltBefore()).toBe(true);
    expect(values.get('crystal:built')).toBe('1');
  } finally {
    if (previousWindow) Object.defineProperty(globalThis, 'window', previousWindow);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});
