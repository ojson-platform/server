import {describe, expect, it} from 'vitest';

import {App} from './app';

describe('Server', () => {
  it('should export App class', () => {
    expect(typeof App).toBe('function');
  });
});
