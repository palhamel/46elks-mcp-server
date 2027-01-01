import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const loadValidateConfig = async () => {
  vi.resetModules();
  const { validateConfig } = await import('../config.js');
  return validateConfig;
};

describe('validateConfig', () => {
  beforeEach(() => {
    vi.stubEnv('ELKS_API_USERNAME', 'test-user');
    vi.stubEnv('ELKS_API_PASSWORD', 'test-pass');
    vi.stubEnv('ELKS_PHONE_NUMBER', '+46700000000');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('accepts a complete configuration', async () => {
    const validateConfig = await loadValidateConfig();
    expect(validateConfig).not.toThrow();
  });

  it.each(['ELKS_API_USERNAME', 'ELKS_API_PASSWORD', 'ELKS_PHONE_NUMBER'])(
    'names %s when it is missing',
    async envVar => {
      vi.stubEnv(envVar, '');
      const validateConfig = await loadValidateConfig();
      expect(validateConfig).toThrow(`Missing required environment variables: ${envVar}\n`);
    }
  );
});
