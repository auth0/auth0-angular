import { InjectionToken, VERSION } from '@angular/core';
import { Auth0Client } from '@auth0/auth0-spa-js';
import { AuthClientConfig } from './auth.config';
import useragent from '../useragent';

/**
 * Creates the underlying `Auth0Client` from the configuration held by
 * `AuthClientConfig`. `AuthModule.forRoot` and `provideAuth0` register it as the
 * factory for the `Auth0ClientService` token.
 *
 * @category Utilities
 */
export class Auth0ClientFactory {
  /**
   * Creates an `Auth0Client`, adding the Angular version to the client info
   * that the SDK sends to Auth0.
   *
   * @param configFactory The service holding the SDK configuration
   * @returns The configured `Auth0Client`
   * @throws If no configuration was set through `AuthModule.forRoot`, `provideAuth0` or `AuthClientConfig.set`
   */
  static createClient(configFactory: AuthClientConfig): Auth0Client {
    const config = configFactory.get();

    if (!config) {
      throw new Error(
        'Configuration must be specified either through AuthModule.forRoot or through AuthClientConfig.set'
      );
    }

    return new Auth0Client({
      ...config,
      auth0Client: {
        name: useragent.name,
        version: useragent.version,
        env: {
          'angular/core': VERSION.full,
        },
      },
    });
  }
}

/**
 * Injection token for the underlying `Auth0Client` from `@auth0/auth0-spa-js`.
 * Inject it to call methods that `AuthService` does not wrap.
 *
 * @category Utilities
 */
export const Auth0ClientService = new InjectionToken<Auth0Client>(
  'auth0.client'
);
