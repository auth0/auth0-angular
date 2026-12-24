import { Injectable, Inject, OnDestroy } from '@angular/core';

import {
  Auth0Client,
  PopupLoginOptions,
  PopupConfigOptions,
  GetTokenSilentlyOptions,
  GetTokenWithPopupOptions,
  RedirectLoginResult,
  GetTokenSilentlyVerboseResponse,
  ConnectAccountRedirectResult,
  RedirectConnectAccountOptions,
  CustomFetchMinimalOutput,
  Fetcher,
  FetcherConfig,
  CustomTokenExchangeOptions,
  TokenEndpointResponse,
  ResponseType,
  RevokeRefreshTokenOptions,
} from '@auth0/auth0-spa-js';
import type {
  EnrollParams,
  ChallengeAuthenticatorParams,
  VerifyParams,
  PasskeySignupOptions,
  PasskeyLoginOptions,
  PasskeySignupChallengeOptions,
  PasskeyLoginChallengeOptions,
  PasskeyGetTokenOptions,
  AuthenticationMethod,
  AuthenticationMethodType,
  Factor,
  UpdateAuthenticationMethodRequest,
  EnrollmentChallengeOptions,
  EnrollmentChallengeResponse,
  EnrollmentVerifyOptions,
  GetUserProfileOptions,
  UpdateUserProfileRequest,
} from '@auth0/auth0-spa-js';

import {
  of,
  from,
  Subject,
  Observable,
  iif,
  defer,
  ReplaySubject,
  throwError,
} from 'rxjs';

import {
  concatMap,
  tap,
  map,
  takeUntil,
  catchError,
  switchMap,
  withLatestFrom,
} from 'rxjs/operators';

import { Auth0ClientService } from './auth.client';
import { AbstractNavigator } from './abstract-navigator';
import { AuthClientConfig, AppState, ConnectedAccount } from './auth.config';
import { AuthState } from './auth.state';
import {
  LogoutOptions,
  ObservableMfaApiClient,
  ObservablePasskeyApiClient,
  ObservableMyAccountApiClient,
  RedirectLoginOptions,
} from './interfaces';

/**
 * The main service of the SDK. Inject it to log users in and out, read the
 * authentication state as Observables, and get access tokens.
 *
 * @typeParam TAppState The shape of the `appState` stored before a redirect and returned by `appState$`
 *
 * @example
 * ```ts
 * export class AppComponent {
 *   constructor(public auth: AuthService) {}
 *
 *   login() {
 *     this.auth.loginWithRedirect().subscribe();
 *   }
 * }
 * ```
 *
 * @category Service & State
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService<TAppState extends AppState = AppState>
  implements OnDestroy
{
  private appStateSubject$ = new ReplaySubject<TAppState>(1);

  // https://stackoverflow.com/a/41177163
  private ngUnsubscribe$ = new Subject<void>();
  /**
   * Emits boolean values indicating the loading state of the SDK.
   *
   * @category Auth State
   */
  readonly isLoading$ = this.authState.isLoading$;

  /**
   * Emits boolean values indicating the authentication state of the user. If `true`, it means a user has authenticated.
   * This depends on the value of `isLoading$`, so there is no need to manually check the loading state of the SDK.
   *
   * @category Auth State
   */
  readonly isAuthenticated$ = this.authState.isAuthenticated$;

  /**
   * Emits details about the authenticated user, or null if not authenticated.
   *
   * @category Auth State
   */
  readonly user$ = this.authState.user$;

  /**
   * Emits ID token claims when authenticated, or null if not authenticated.
   *
   * @category Auth State
   */
  readonly idTokenClaims$ = this.authState.idTokenClaims$;

  /**
   * Emits errors that occur during login, or when checking for an active session on startup.
   *
   * @category Auth State
   */
  readonly error$ = this.authState.error$;

  /**
   * Emits the value (if any) that was passed to the `loginWithRedirect` method call
   * but only **after** `handleRedirectCallback` is first called
   *
   * @category Auth State
   */
  readonly appState$ = this.appStateSubject$.asObservable();

  /**
   * Created by Angular's dependency injection, do not call it directly.
   * Starts checking for an existing session, or handles the redirect callback
   * when the page was opened by one.
   *
   * @category Advanced
   */
  constructor(
    @Inject(Auth0ClientService) private auth0Client: Auth0Client,
    private configFactory: AuthClientConfig,
    private navigator: AbstractNavigator,
    private authState: AuthState
  ) {
    const checkSessionOrCallback$ = (isCallback: boolean) =>
      iif(
        () => isCallback,
        this.handleRedirectCallback(),
        defer(() => this.auth0Client.checkSession())
      );

    this.shouldHandleCallback()
      .pipe(
        switchMap((isCallback) =>
          checkSessionOrCallback$(isCallback).pipe(
            catchError((error) => {
              const config = this.configFactory.get();
              this.navigator.navigateByUrl(config.errorPath || '/');
              this.authState.setError(error);
              return of(undefined);
            })
          )
        ),
        tap(() => {
          this.authState.setIsLoading(false);
        }),
        takeUntil(this.ngUnsubscribe$)
      )
      .subscribe();
  }

  /**
   * Called when the service is destroyed
   *
   * @category Advanced
   */
  ngOnDestroy(): void {
    // https://stackoverflow.com/a/41177163
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }

  /**
   * ```js
   * loginWithRedirect(options);
   * ```
   *
   * Performs a redirect to `/authorize` using the parameters
   * provided as arguments. Random and secure `state` and `nonce`
   * parameters will be auto-generated.
   *
   * @param options The login options
   *
   * @returns An Observable that completes once the redirect to Auth0 has started. If you pass `openUrl`, it completes once your callback has resolved, which does not mean the browser navigated
   *
   * @category Authentication
   */
  loginWithRedirect(
    options?: RedirectLoginOptions<TAppState>
  ): Observable<void> {
    return from(this.auth0Client.loginWithRedirect(options));
  }

  /**
   * ```js
   * connectAccountWithRedirect({
   *   connection: 'google-oauth2',
   *   scopes: ['openid', 'profile', 'email', 'https://www.googleapis.com/auth/drive.readonly'],
   *   authorization_params: {
   *     // additional authorization params to forward to the authorization server
   *   }
   * });
   * ```
   *
   * Redirects to the `/connect` URL using the parameters
   * provided as arguments. This then redirects to the connection's login page
   * where the user can authenticate and authorize the account to be connected.
   *
   * If connecting the account is successful, `handleRedirectCallback` will be called
   * with the details of the connected account.
   *
   * @param options The connect account options
   *
   * @returns An Observable that completes once the redirect to connect the account has started. If you pass `openUrl`, it completes once your callback has resolved, which does not mean the browser navigated
   *
   * @category Authentication
   */
  connectAccountWithRedirect(
    options: RedirectConnectAccountOptions<TAppState>
  ): Observable<void> {
    return from(this.auth0Client.connectAccountWithRedirect(options));
  }

  /**
   * ```js
   * loginWithPopup(options).subscribe(() => {});
   * ```
   *
   * Opens a popup with the `/authorize` URL using the parameters
   * provided as arguments. Random and secure `state` and `nonce`
   * parameters will be auto-generated. If the response is successful,
   * results will be valid according to their expiration times.
   *
   * IMPORTANT: This method has to be called from an event handler
   * that was started by the user like a button click, for example,
   * otherwise the popup will be blocked in most browsers.
   *
   * @param options The login options
   * @param config Configuration for the popup window
   *
   * @returns An Observable that completes once the user has logged in, which triggers a refresh of the authentication state (observe `user$` for the updated user)
   *
   * @category Authentication
   */
  loginWithPopup(
    options?: PopupLoginOptions,
    config?: PopupConfigOptions
  ): Observable<void> {
    return from(
      this.auth0Client.loginWithPopup(options, config).then(() => {
        this.authState.refresh();
      })
    );
  }

  /**
   * ```js
   * logout();
   * ```
   *
   * Clears the application session and performs a redirect to `/v2/logout`, using
   * the parameters provided as arguments, to clear the Auth0 session.
   * If the `federated` option is specified it also clears the Identity Provider session.
   * If the `openUrl` option is set to false, it only clears the application session.
   * It is invalid to set both the `federated` to true and `openUrl` to `false`,
   * and an error will be thrown if you do.
   * [Read more about how Logout works at Auth0](https://auth0.com/docs/logout).
   *
   * @param options The logout options
   *
   * @returns An Observable that completes once the application session is cleared. Unless `openUrl` is `false`, this happens after the redirect to log out has started. If you pass an `openUrl` callback, it completes once your callback has resolved, which does not mean the browser navigated
   *
   * @category Authentication
   */
  logout(options?: LogoutOptions): Observable<void> {
    return from(
      this.auth0Client.logout(options).then(() => {
        if (options?.openUrl === false || options?.openUrl) {
          this.authState.refresh();
        }
      })
    );
  }

  /**
   * ```js
   * revokeRefreshToken(options).subscribe(() => ...)
   * ```
   *
   * Revokes the refresh token using the `/oauth/revoke` endpoint, so it can no
   * longer be used to obtain new access tokens. With the default (offline)
   * refresh tokens, the cached access token is kept and remains valid until it
   * expires.
   *
   * If `useRefreshTokens` is not enabled, this is a no-op.
   *
   * When using Multi-Resource Refresh Tokens (MRRT), a single refresh token may
   * cover multiple audiences, so revoking it affects all of them.
   *
   * When `refreshTokenMode` is `RefreshTokenMode.Online`, revoking the Online Refresh
   * Token also terminates the Auth0 session and clears the local cache, so
   * `isAuthenticated$` emits `false` and `user$` emits `null`.
   *
   * To terminate the user's session with a redirect, use `logout` instead.
   *
   * @param options Identifies which refresh token to revoke. Defaults to the audience configured in `authorizationParams`.
   *
   * @returns An Observable that completes once the refresh token has been revoked
   *
   * @category Tokens
   */
  revokeRefreshToken(options?: RevokeRefreshTokenOptions): Observable<void> {
    return of(this.auth0Client).pipe(
      concatMap((client) => client.revokeRefreshToken(options)),
      tap(() => {
        this.authState.refresh();
      }),
      catchError((error) => {
        this.authState.setError(error);
        this.authState.refresh();
        return throwError(error);
      })
    );
  }

  /**
   * Fetches a new access token and returns the response from the /oauth/token endpoint, omitting the refresh token.
   *
   * If refresh tokens are used, the token endpoint is called directly with the
   * 'refresh_token' grant. If no refresh token is available to make this call,
   * the SDK only falls back to using an iframe to the '/authorize' URL if the
   * `useRefreshTokensFallback` setting is `true`. By default it is `false`, and
   * the call fails with `MissingRefreshTokenError`.
   *
   * Falling back to an iframe requires access to the `auth0` cookie, so it
   * fails where that cookie is blocked, for example in browsers that block
   * third-party cookies by default (Safari, Brave, etc).
   *
   * @param options The options for configuring the token fetch.
   * @returns An Observable that emits the detailed token response, which may come from the cache, or `undefined` if `cacheMode` is `'cache-only'` and there is no eligible cached token (a cached token with less than 60 seconds left is not eligible), or if the session expiry ceiling has been reached
   *
   * @category Tokens
   */
  getAccessTokenSilently(
    options: GetTokenSilentlyOptions & { detailedResponse: true }
  ): Observable<GetTokenSilentlyVerboseResponse | undefined>;

  /**
   * Fetches a new access token and returns it.
   *
   * If refresh tokens are used, the token endpoint is called directly with the
   * 'refresh_token' grant. If no refresh token is available to make this call,
   * the SDK only falls back to using an iframe to the '/authorize' URL if the
   * `useRefreshTokensFallback` setting is `true`. By default it is `false`, and
   * the call fails with `MissingRefreshTokenError`.
   *
   * Falling back to an iframe requires access to the `auth0` cookie, so it
   * fails where that cookie is blocked, for example in browsers that block
   * third-party cookies by default (Safari, Brave, etc).
   *
   * @param options The options for configuring the token fetch.
   * @returns An Observable that emits the access token, or `undefined` if `cacheMode` is `'cache-only'` and there is no eligible cached token (a cached token with less than 60 seconds left is not eligible), or if the session expiry ceiling has been reached
   *
   * @category Tokens
   */
  getAccessTokenSilently(
    options?: GetTokenSilentlyOptions
  ): Observable<string | undefined>;

  /**
   * ```js
   * getAccessTokenSilently(options).subscribe(token => ...)
   * ```
   *
   * If there's a valid token stored, return it. Otherwise, opens an
   * iframe with the `/authorize` URL using the parameters provided
   * as arguments. Random and secure `state` and `nonce` parameters
   * will be auto-generated. If the response is successful, results
   * will be valid according to their expiration times.
   *
   * If refresh tokens are used, the token endpoint is called directly with the
   * 'refresh_token' grant. If no refresh token is available to make this call,
   * the SDK only falls back to using an iframe to the '/authorize' URL if the
   * `useRefreshTokensFallback` setting is `true`. By default it is `false`, and
   * the call fails with `MissingRefreshTokenError`.
   *
   * This method may use a web worker to perform the token call if the in-memory
   * cache is used.
   *
   * Falling back to an iframe requires access to the `auth0` cookie, so it
   * fails where that cookie is blocked, for example in browsers that block
   * third-party cookies by default (Safari, Brave, etc).
   *
   * @param options The options for configuring the token fetch.
   *
   * @returns An Observable that emits the access token, or the full token response when `detailedResponse` is `true`, or `undefined` if `cacheMode` is `'cache-only'` and there is no eligible cached token (a cached token with less than 60 seconds left is not eligible), or if the session expiry ceiling has been reached
   *
   * @category Tokens
   */
  getAccessTokenSilently(
    options: GetTokenSilentlyOptions = {}
  ): Observable<string | GetTokenSilentlyVerboseResponse | undefined> {
    return of(this.auth0Client).pipe(
      concatMap((client) =>
        options.detailedResponse === true
          ? client.getTokenSilently({ ...options, detailedResponse: true })
          : client.getTokenSilently(options)
      ),
      tap((token) => {
        if (token) {
          this.authState.setAccessToken(
            typeof token === 'string' ? token : token.access_token
          );
        } else {
          // spa-js returns undefined when cacheMode is 'cache-only' with no
          // cached entry, or when an IPSIE session_expiry ceiling is reached.
          this.authState.refresh();
        }
      }),
      catchError((error) => {
        this.authState.setError(error);
        this.authState.refresh();
        return throwError(error);
      })
    );
  }

  /**
   * ```js
   * getAccessTokenWithPopup(options).subscribe(token => ...)
   * ```
   *
   * Get an access token interactively.
   *
   * Opens a popup with the `/authorize` URL using the parameters
   * provided as arguments. Random and secure `state` and `nonce`
   * parameters will be auto-generated. If the response is successful,
   * results will be valid according to their expiration times.
   *
   * @param options The options for configuring the token fetch.
   * @returns An Observable that emits the access token, or `undefined` if no token was returned
   *
   * @category Tokens
   */
  getAccessTokenWithPopup(
    options?: GetTokenWithPopupOptions
  ): Observable<string | undefined> {
    return of(this.auth0Client).pipe(
      concatMap((client) => client.getTokenWithPopup(options)),
      tap((token) => {
        if (token) {
          this.authState.setAccessToken(token);
        }
      }),
      catchError((error) => {
        this.authState.setError(error);
        this.authState.refresh();
        return throwError(error);
      })
    );
  }

  /**
   * ```js
   * loginWithCustomTokenExchange(options).subscribe(tokenResponse => ...)
   * ```
   *
   * Exchanges an external subject token for Auth0 tokens and establishes an authenticated session.
   *
   * This method implements the token exchange grant as specified in RFC 8693.
   * It performs a token exchange by sending a request to the `/oauth/token` endpoint
   * with the external token and returns Auth0 tokens (access token, ID token, etc.).
   *
   * The request includes the following parameters:
   * - `grant_type`: Hard-coded to "urn:ietf:params:oauth:grant-type:token-exchange"
   * - `subject_token`: The external token to be exchanged
   * - `subject_token_type`: A namespaced URI identifying the token type (must be under your organization's control)
   * - `audience`: The target audience (falls back to the SDK's default audience if not provided)
   * - `scope`: Space-separated list of scopes (merged with the SDK's default scopes)
   *
   * After a successful token exchange, this method updates the authentication state
   * to ensure consistency with the standard authentication flows.
   *
   * @param options The options required to perform the token exchange
   * @returns An Observable that emits the token endpoint response containing Auth0 tokens
   *
   * @category Tokens
   */
  loginWithCustomTokenExchange(
    options: CustomTokenExchangeOptions
  ): Observable<TokenEndpointResponse> {
    return of(this.auth0Client).pipe(
      concatMap((client) => client.loginWithCustomTokenExchange(options)),
      tap((tokenResponse) => {
        if (tokenResponse.access_token) {
          this.authState.setAccessToken(tokenResponse.access_token);
        }
      }),
      catchError((error) => {
        this.authState.setError(error);
        this.authState.refresh();
        return throwError(error);
      })
    );
  }

  /**
   * ```js
   * handleRedirectCallback(url).subscribe(result => ...)
   * ```
   *
   * After the browser redirects back to the callback page,
   * call `handleRedirectCallback` to handle success and error
   * responses from Auth0. If the response is successful, results
   * will be valid according to their expiration times.
   *
   * Calling this method also refreshes the authentication and user states.
   *
   * @param url The URL to that should be used to retrieve the `state` and `code` values. Defaults to `window.location.href` if not given.
   *
   * @returns An Observable that emits the result of handling the redirect, either a login or a connect account result
   *
   * @category Authentication
   */
  handleRedirectCallback(
    url?: string
  ): Observable<
    RedirectLoginResult<TAppState> | ConnectAccountRedirectResult<TAppState>
  > {
    return defer(() =>
      this.auth0Client.handleRedirectCallback<TAppState>(url)
    ).pipe(
      withLatestFrom(this.authState.isLoading$),
      tap(([result, isLoading]) => {
        if (!isLoading) {
          this.authState.refresh();
        }
        const { appState, response_type, ...rest } = result;
        const target = appState?.target ?? '/';

        if (response_type === ResponseType.ConnectCode) {
          this.appStateSubject$.next({
            ...(appState ?? {}),
            response_type,
            connectedAccount: rest as ConnectedAccount,
          } as TAppState);
        } else if (appState) {
          this.appStateSubject$.next(appState);
        }

        this.navigator.navigateByUrl(target);
      }),
      map(([result]) => result)
    );
  }

  /**
   * ```js
   * getDpopNonce(id).subscribe(nonce => ...)
   * ```
   *
   * Gets the DPoP nonce for the specified domain or the default domain.
   * The nonce is used in DPoP proof generation for token binding.
   *
   * @param id Optional identifier for the domain. If not provided, uses the default domain.
   * @returns An Observable that emits the DPoP nonce string or undefined if not available.
   *
   * @category Advanced
   */
  getDpopNonce(id?: string): Observable<string | undefined> {
    return from(this.auth0Client.getDpopNonce(id));
  }

  /**
   * ```js
   * setDpopNonce(nonce, id).subscribe(() => ...)
   * ```
   *
   * Sets the DPoP nonce for the specified domain or the default domain.
   * This is typically used after receiving a new nonce from the authorization server.
   *
   * @param nonce The DPoP nonce value to set.
   * @param id Optional identifier for the domain. If not provided, uses the default domain.
   * @returns An Observable that completes when the nonce is set.
   *
   * @category Advanced
   */
  setDpopNonce(nonce: string, id?: string): Observable<void> {
    return from(this.auth0Client.setDpopNonce(nonce, id));
  }

  /**
   * ```js
   * generateDpopProof(params).subscribe(proof => ...)
   * ```
   *
   * Generates a DPoP (Demonstrating Proof-of-Possession) proof JWT.
   * This proof is used to bind access tokens to a specific client, providing
   * an additional layer of security for token usage.
   *
   * @param params Configuration for generating the DPoP proof
   * @param params.url The URL of the resource server endpoint
   * @param params.method The HTTP method (e.g., 'GET', 'POST')
   * @param params.nonce Optional DPoP nonce from the authorization server
   * @param params.accessToken The access token to bind to the proof
   * @returns An Observable that emits the generated DPoP proof as a JWT string.
   *
   * @category Advanced
   */
  generateDpopProof(params: {
    url: string;
    method: string;
    nonce?: string;
    accessToken: string;
  }): Observable<string> {
    return from(this.auth0Client.generateDpopProof(params));
  }

  /**
   * ```js
   * const fetcher = createFetcher(config);
   * ```
   *
   * Creates a custom fetcher instance that can be used to make authenticated
   * HTTP requests. The fetcher automatically handles token refresh and can
   * be configured with custom request/response handling.
   *
   * @param config Optional configuration for the fetcher
   * @returns A Fetcher instance configured with the Auth0 client.
   *
   * @category Advanced
   */
  createFetcher<TOutput extends CustomFetchMinimalOutput = Response>(
    config?: FetcherConfig<TOutput>
  ): Fetcher<TOutput> {
    return this.auth0Client.createFetcher(config);
  }

  /**
   * Provides MFA (Multi-Factor Authentication) operations as Observables.
   *
   * These methods are available after `getAccessTokenSilently` throws an `MfaRequiredError`.
   * Use the `mfa_token` from the error to call these methods.
   *
   * @category Sub-clients
   */
  readonly mfa: ObservableMfaApiClient = {
    getAuthenticators: (mfaToken: string) =>
      from(this.auth0Client.mfa.getAuthenticators(mfaToken)),
    enroll: (params: EnrollParams) => from(this.auth0Client.mfa.enroll(params)),
    challenge: (params: ChallengeAuthenticatorParams) =>
      from(this.auth0Client.mfa.challenge(params)),
    getEnrollmentFactors: (mfaToken: string) =>
      from(this.auth0Client.mfa.getEnrollmentFactors(mfaToken)),
    verify: (params: VerifyParams) => from(this.auth0Client.mfa.verify(params)),
  };

  /**
   * Provides Passkey (WebAuthn) authentication as Observables.
   *
   * `signup`, `continueSignup` and `login` handle the full WebAuthn
   * challenge-response flow internally. `getSignupChallenge`,
   * `getLoginChallenge` and `getTokenWithPasskey` are granular APIs that let
   * the app run the WebAuthn ceremony itself.
   *
   * Methods that return tokens update the authentication state on success to
   * ensure consistency with the standard authentication flows. The challenge
   * methods do not change the authentication state.
   *
   * @category Sub-clients
   */
  readonly passkey: ObservablePasskeyApiClient = {
    signup: (options: PasskeySignupOptions) =>
      of(this.auth0Client).pipe(
        concatMap((client) => client.passkey.signup(options)),
        tap((tokenResponse) => {
          if (tokenResponse.access_token) {
            this.authState.setAccessToken(tokenResponse.access_token);
          }
        }),
        catchError((error) => {
          this.authState.setError(error);
          this.authState.refresh();
          return throwError(error);
        })
      ),
    continueSignup: (verification: { email?: string; phone?: string }) =>
      of(this.auth0Client).pipe(
        concatMap((client) => client.passkey.continueSignup(verification)),
        tap((tokenResponse) => {
          if (tokenResponse.access_token) {
            this.authState.setAccessToken(tokenResponse.access_token);
          }
        }),
        catchError((error) => {
          this.authState.setError(error);
          this.authState.refresh();
          return throwError(error);
        })
      ),
    login: (options?: PasskeyLoginOptions) =>
      of(this.auth0Client).pipe(
        concatMap((client) => client.passkey.login(options)),
        tap((tokenResponse) => {
          if (tokenResponse.access_token) {
            this.authState.setAccessToken(tokenResponse.access_token);
          }
        }),
        catchError((error) => {
          this.authState.setError(error);
          this.authState.refresh();
          return throwError(error);
        })
      ),
    getSignupChallenge: (options: PasskeySignupChallengeOptions) =>
      of(this.auth0Client).pipe(
        concatMap((client) => client.passkey.getSignupChallenge(options)),
        catchError((error) => {
          this.authState.setError(error);
          return throwError(error);
        })
      ),
    getLoginChallenge: (options?: PasskeyLoginChallengeOptions) =>
      of(this.auth0Client).pipe(
        concatMap((client) => client.passkey.getLoginChallenge(options)),
        catchError((error) => {
          this.authState.setError(error);
          return throwError(error);
        })
      ),
    getTokenWithPasskey: (options: PasskeyGetTokenOptions) =>
      of(this.auth0Client).pipe(
        concatMap((client) => client.passkey.getTokenWithPasskey(options)),
        tap((tokenResponse) => {
          if (tokenResponse.access_token) {
            this.authState.setAccessToken(tokenResponse.access_token);
          }
        }),
        catchError((error) => {
          this.authState.setError(error);
          this.authState.refresh();
          return throwError(error);
        })
      ),
  };

  /**
   * Provides MyAccount API operations as Observables.
   *
   * Allows the authenticated user to list, enroll, update, and delete their
   * authentication methods, and to read and update their profile. Passwords
   * (Early Access) are set or changed through `enrollmentChallenge` and
   * `enrollmentVerify`, and removed with `deleteAuthenticationMethod`.
   * Requires an access token with the appropriate
   * `read/create/update/delete:me:authentication_methods` scopes, and
   * `read:me:profile` / `update:me:profile` for the profile methods.
   *
   * @category Sub-clients
   */
  readonly myAccount: ObservableMyAccountApiClient = {
    getFactors: () => from(this.auth0Client.myAccount.getFactors()),
    getAuthenticationMethods: (type?: AuthenticationMethodType) =>
      from(this.auth0Client.myAccount.getAuthenticationMethods(type)),
    getAuthenticationMethod: (id: string) =>
      from(this.auth0Client.myAccount.getAuthenticationMethod(id)),
    deleteAuthenticationMethod: (id: string) =>
      from(this.auth0Client.myAccount.deleteAuthenticationMethod(id)),
    updateAuthenticationMethod: (
      id: string,
      data: UpdateAuthenticationMethodRequest
    ) => from(this.auth0Client.myAccount.updateAuthenticationMethod(id, data)),
    enrollmentChallenge: (options: EnrollmentChallengeOptions) =>
      from(this.auth0Client.myAccount.enrollmentChallenge(options)),
    enrollmentVerify: (options: EnrollmentVerifyOptions) =>
      from(this.auth0Client.myAccount.enrollmentVerify(options)),
    getUserProfile: (options?: GetUserProfileOptions) =>
      from(this.auth0Client.myAccount.getUserProfile(options)),
    updateUserProfile: (data: UpdateUserProfileRequest) =>
      from(this.auth0Client.myAccount.updateUserProfile(data)),
  };

  private shouldHandleCallback(): Observable<boolean> {
    return of(location.search).pipe(
      map((search) => {
        const searchParams = new URLSearchParams(search);
        return (
          (searchParams.has('code') ||
            searchParams.has('connect_code') ||
            searchParams.has('error')) &&
          searchParams.has('state') &&
          !this.configFactory.get().skipRedirectCallback
        );
      })
    );
  }
}
