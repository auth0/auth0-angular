import { vi, describe, it, expect, beforeEach } from 'vitest';

// Mock spa-js so the re-export chain resolves without a real network call.
// isFederatedDomain gets a controllable implementation so we can drive the
// federated / non-federated / discovery-failure branches.
const isFederatedDomainMock = vi.fn();

vi.mock('@auth0/auth0-spa-js', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@auth0/auth0-spa-js')>();
  return {
    ...actual,
    isFederatedDomain: (...args: unknown[]) => isFederatedDomainMock(...args),
  };
});

import {
  GenericError,
  isFederatedDomain,
  NetworkError,
  PasskeyVerificationRequiredError,
} from './public-api';

describe('public-api', () => {
  describe('Enterprise Connect', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('re-exports isFederatedDomain from the package root', () => {
      expect(typeof isFederatedDomain).toBe('function');
    });

    it('forwards the domain and email domain and returns true for a managed domain', async () => {
      isFederatedDomainMock.mockResolvedValue(true);

      const federated = await isFederatedDomain('tenant.auth0.com', 'acme.com');

      expect(federated).toBe(true);
      expect(isFederatedDomainMock).toHaveBeenCalledWith(
        'tenant.auth0.com',
        'acme.com'
      );
    });

    it('propagates false for an unmanaged domain', async () => {
      isFederatedDomainMock.mockResolvedValue(false);

      await expect(
        isFederatedDomain('tenant.auth0.com', 'gmail.com')
      ).resolves.toBe(false);
    });
  });

  describe('Passkey identifier verification', () => {
    it('re-exports PasskeyVerificationRequiredError from spa-js, so instanceof checks match', async () => {
      const spa = await import('@auth0/auth0-spa-js');
      const error = new spa.PasskeyVerificationRequiredError(['email']);

      expect(PasskeyVerificationRequiredError).toBe(
        spa.PasskeyVerificationRequiredError
      );
      expect(error).toBeInstanceOf(PasskeyVerificationRequiredError);
      expect(error).toBeInstanceOf(GenericError);
      expect(error.verificationRequired).toEqual(['email']);
    });
  });

  describe('Network errors', () => {
    it('re-exports NetworkError from spa-js, so instanceof checks match', async () => {
      const spa = await import('@auth0/auth0-spa-js');
      const error = new spa.NetworkError('Failed to fetch');

      expect(NetworkError).toBe(spa.NetworkError);
      expect(error).toBeInstanceOf(NetworkError);
      expect(error).toBeInstanceOf(GenericError);
      expect(error.error).toBe('network_error');
    });
  });
});
