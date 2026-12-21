import { describe, expect, it } from 'vitest';
import {
  ensureProfileGatewayAuth,
  isUnsupportedBaselineSetupError,
} from '../../src/services/profile-backend.js';

describe('ensureProfileGatewayAuth', () => {
  it('mints a token when baseline setup leaves gateway auth empty', () => {
    const config = { gateway: { mode: 'local' } };
    ensureProfileGatewayAuth(config);
    expect(config.gateway.mode).toBe('local');
    expect(config.gateway.auth?.mode).toBe('token');
    expect(config.gateway.auth?.token).toMatch(/^[a-f0-9]{64}$/);
  });

  it('preserves an existing gateway token', () => {
    const config = { gateway: { auth: { mode: 'token', token: 'keep-me' } } };
    ensureProfileGatewayAuth(config);
    expect(config.gateway.auth?.token).toBe('keep-me');
  });
});

describe('isUnsupportedBaselineSetupError', () => {
  it('detects older CLIs that reject --baseline', () => {
    expect(isUnsupportedBaselineSetupError(new Error("error: unknown option '--baseline'"))).toBe(true);
  });

  it('does not treat current baseline usage errors as a missing flag', () => {
    expect(isUnsupportedBaselineSetupError(new Error('--baseline cannot be combined with: --non-interactive'))).toBe(false);
  });
});
