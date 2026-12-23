import {
  RedirectLoginOptions as SPARedirectLoginOptions,
  LogoutOptions as SPALogoutOptions,
} from '@auth0/auth0-spa-js';
import type {
  Authenticator,
  EnrollParams,
  EnrollmentResponse,
  ChallengeAuthenticatorParams,
  ChallengeResponse,
  VerifyParams,
  EnrollmentFactor,
  TokenEndpointResponse,
  PasskeySignupOptions,
  PasskeyLoginOptions,
  PasskeySignupChallengeOptions,
  PasskeyLoginChallengeOptions,
  PasskeySignupChallenge,
  PasskeyLoginChallenge,
  PasskeyGetTokenOptions,
  AuthenticationMethod,
  AuthenticationMethodType,
  Factor,
  UpdateAuthenticationMethodRequest,
  EnrollmentChallengeOptions,
  EnrollmentChallengeResponse,
  EnrollmentVerifyOptions,
  UserProfile,
  GetUserProfileOptions,
  UpdateUserProfileRequest,
} from '@auth0/auth0-spa-js';
import { Observable } from 'rxjs';

/**
 * The options for `AuthService.loginWithRedirect`. Same as the spa-js
 * `RedirectLoginOptions`, without the deprecated `onRedirect`. To control the
 * redirect yourself, pass `openUrl`.
 *
 * @typeParam TAppState The shape of the `appState` to store before the redirect
 *
 * @category Service & State
 */
export interface RedirectLoginOptions<TAppState>
  extends Omit<SPARedirectLoginOptions<TAppState>, 'onRedirect'> {}

/**
 * The options for `AuthService.logout`. Same as the spa-js `LogoutOptions`,
 * without the deprecated `onRedirect`. To control the redirect yourself, pass
 * `openUrl`.
 *
 * @category Service & State
 */
export interface LogoutOptions extends Omit<SPALogoutOptions, 'onRedirect'> {}

/**
 * Observable-based MFA API client exposed by `AuthService.mfa`.
 *
 * This is the Angular counterpart of `MfaApiClient` from `@auth0/auth0-spa-js`.
 * All methods return `Observable` instead of `Promise`.
 *
 * @category Service & State
 */
export interface ObservableMfaApiClient {
  /**
   * Returns the list of enrolled MFA authenticators for the current user,
   * filtered by the challenge types stored in the MFA context.
   * @param mfaToken The `mfa_token` from the `MfaRequiredError`
   * @returns An Observable that emits the enrolled authenticators
   * @throws Rejects with {@link MfaListAuthenticatorsError}
   */
  getAuthenticators(mfaToken: string): Observable<Authenticator[]>;

  /**
   * Enrolls a new MFA authenticator (OTP, SMS, Voice, Email, or Push).
   * @param params The factor to enroll and its details
   * @returns An Observable that emits the enrollment response
   * @throws Rejects with {@link MfaEnrollmentError}
   */
  enroll(params: EnrollParams): Observable<EnrollmentResponse>;

  /**
   * Initiates an MFA challenge, sending an OOB code via SMS, email, or push,
   * or preparing for OTP entry. Required for all factor types except OTP,
   * where it is optional.
   * @param params The MFA token, the challenge type and optionally the authenticator to challenge
   * @returns An Observable that emits the challenge response
   * @throws Rejects with {@link MfaChallengeError}
   */
  challenge(
    params: ChallengeAuthenticatorParams
  ): Observable<ChallengeResponse>;

  /**
   * Returns the available enrollment factors from the stored MFA context.
   * A non-empty result means the user must enroll before they can authenticate.
   * @param mfaToken The `mfa_token` from the `MfaRequiredError`
   * @returns An Observable that emits the factors the user can enroll
   * @throws Rejects with {@link MfaEnrollmentFactorsError}
   */
  getEnrollmentFactors(mfaToken: string): Observable<EnrollmentFactor[]>;

  /**
   * Verifies an MFA challenge and returns raw tokens. The grant type is inferred
   * automatically from the provided field: `otp`, `oobCode`, or `recoveryCode`.
   * Angular auth state (`isAuthenticated$`, `user$`) is not updated automatically —
   * call `getAccessTokenSilently()` afterwards to reflect the new session.
   * @param params The MFA token and the OTP, OOB or recovery code to verify
   * @returns An Observable that emits the token endpoint response
   * @throws Rejects with {@link MfaVerifyError} if the MFA context is not found, or none of `otp`, `oobCode` or `recoveryCode` is given
   * @throws Rejects with {@link GenericError} if the code is wrong or expired, or the token request fails
   */
  verify(params: VerifyParams): Observable<TokenEndpointResponse>;
}

/**
 * Observable-based Passkey API client exposed by `AuthService.passkey`.
 *
 * Wraps `PasskeyApiClient` from `@auth0/auth0-spa-js`. `signup`,
 * `continueSignup` and `login` handle the full WebAuthn flow internally and
 * update Angular auth state on success. `getSignupChallenge`,
 * `getLoginChallenge` and `getTokenWithPasskey` are granular APIs for running
 * the WebAuthn ceremony yourself.
 * All methods return `Observable` instead of `Promise`.
 *
 * @category Service & State
 */
export interface ObservablePasskeyApiClient {
  /**
   * Registers a new user with a passkey credential.
   * Updates `isAuthenticated$` and `user$` on success.
   *
   * If the connection requires identifier verification, this errors with
   * `PasskeyVerificationRequiredError` before the passkey prompt is shown.
   * Collect the OTP codes and call `continueSignup()` to finish.
   * @param options The signup options
   * @returns An Observable that emits the token endpoint response
   * @throws Rejects with {@link PasskeyRegisterError}
   * @throws Rejects with {@link PasskeyVerificationRequiredError}
   * @throws Rejects with {@link PasskeyGetTokenError}
   * @throws Rejects with {@link GenericError} if the token exchange fails
   * @throws Rejects with {@link PasskeyError}
   */
  signup(options: PasskeySignupOptions): Observable<TokenEndpointResponse>;

  /**
   * Continues a signup that was interrupted by identifier verification.
   * Call this after `signup()` errors with `PasskeyVerificationRequiredError`,
   * passing an OTP code for each identifier in `verificationRequired`.
   * Updates `isAuthenticated$` and `user$` on success.
   *
   * If a code is wrong and the session is still active, this errors with a
   * `PasskeyGetTokenError` where `isRetryable` is `true`. Collect new codes for
   * `error.verificationRequired` and call `continueSignup()` again; the same
   * passkey is reused, so the user is not prompted again.
   * @param verification The OTP codes for the identifiers that need verification
   * @returns An Observable that emits the token endpoint response
   * @throws Rejects with {@link PasskeyError} with code `no_pending_signup`, `missing_verification_code` or `passkey_cancelled`
   * @throws Rejects with {@link PasskeyGetTokenError} if an OTP code is wrong and the session is still active (`isRetryable: true`)
   * @throws Rejects with {@link GenericError} if the token exchange fails
   */
  continueSignup(verification: {
    email?: string;
    phone?: string;
  }): Observable<TokenEndpointResponse>;

  /**
   * Authenticates an existing user via passkey assertion.
   * Updates `isAuthenticated$` and `user$` on success.
   * @param options The login options
   * @returns An Observable that emits the token endpoint response
   * @throws Rejects with {@link PasskeyChallengeError}
   * @throws Rejects with {@link PasskeyGetTokenError}
   * @throws Rejects with {@link GenericError} if the token exchange fails
   * @throws Rejects with {@link PasskeyError}
   */
  login(options?: PasskeyLoginOptions): Observable<TokenEndpointResponse>;

  /**
   * Requests a passkey signup challenge.
   *
   * Step 1 of the granular signup flow. Emits the `authSession` and a decoded
   * `publicKey` (`PublicKeyCredentialCreationOptions`). Pass `publicKey` to
   * `navigator.credentials.create()`, then hand the credential and
   * `authSession` to `getTokenWithPasskey()`.
   *
   * If the connection requires identifier verification, `verificationRequired`
   * lists the identifiers to verify. Collect the OTP codes before calling
   * `navigator.credentials.create()` and pass them as `verification` to
   * `getTokenWithPasskey()`.
   *
   * Does not change the auth state.
   * @param options The signup challenge options
   * @returns An Observable that emits the signup challenge
   * @throws Rejects with {@link PasskeyError} if WebAuthn is not supported in the browser
   * @throws Rejects with {@link PasskeyRegisterError} if the challenge request fails
   */
  getSignupChallenge(
    options: PasskeySignupChallengeOptions
  ): Observable<PasskeySignupChallenge>;

  /**
   * Requests a passkey login challenge.
   *
   * Step 1 of the granular login flow. Emits the `authSession` and a decoded
   * `publicKey` (`PublicKeyCredentialRequestOptions`). Pass `publicKey` to
   * `navigator.credentials.get()`, then hand the credential and `authSession`
   * to `getTokenWithPasskey()`.
   *
   * Does not change the auth state.
   * @param options The login challenge options
   * @returns An Observable that emits the login challenge
   * @throws Rejects with {@link PasskeyError} if WebAuthn is not supported in the browser
   * @throws Rejects with {@link PasskeyChallengeError} if the challenge request fails
   */
  getLoginChallenge(
    options?: PasskeyLoginChallengeOptions
  ): Observable<PasskeyLoginChallenge>;

  /**
   * Exchanges a signed passkey credential for tokens.
   *
   * Step 2 of the granular flow. Accepts the raw `PublicKeyCredential` from
   * either `navigator.credentials.create()` (signup) or
   * `navigator.credentials.get()` (login).
   * Updates `isAuthenticated$` and `user$` on success.
   *
   * If an OTP code in `verification` is wrong and the session is still active,
   * this errors with a `PasskeyGetTokenError` where `isRetryable` is `true`.
   * Call `getTokenWithPasskey()` again with `error.authSession`, the same
   * `credential`, and new codes for `error.verificationRequired`.
   * @param options The `authSession`, the signed credential and any verification codes
   * @returns An Observable that emits the token endpoint response
   * @throws Rejects with {@link PasskeyError} if WebAuthn is not supported in the browser
   * @throws Rejects with {@link PasskeyError} if the credential is invalid or a code in `verification` is empty
   * @throws Rejects with {@link PasskeyGetTokenError} if an OTP code is wrong and the session is still active (`isRetryable: true`)
   * @throws Rejects with {@link GenericError} if the token exchange fails
   */
  getTokenWithPasskey(
    options: PasskeyGetTokenOptions
  ): Observable<TokenEndpointResponse>;
}

/**
 * Observable-based MyAccount API client exposed by `AuthService.myAccount`.
 *
 * This is the Angular counterpart of `MyAccountApiClient` from `@auth0/auth0-spa-js`.
 * All methods return `Observable` instead of `Promise`.
 *
 * @category Service & State
 */
export interface ObservableMyAccountApiClient {
  /**
   * Returns the list of factors with their enabled and enrollment status.
   * @returns An Observable that emits the factors
   * @throws Rejects with {@link MyAccountApiError}
   */
  getFactors(): Observable<Factor[]>;

  /**
   * Returns the authenticated user's enrolled authentication methods,
   * optionally filtered by type.
   * @param type Only return methods of this type
   * @returns An Observable that emits the authentication methods
   * @throws Rejects with {@link MyAccountApiError}
   */
  getAuthenticationMethods(
    type?: AuthenticationMethodType
  ): Observable<AuthenticationMethod[]>;

  /**
   * Returns a single authentication method by its ID.
   * @param id The ID of the authentication method
   * @returns An Observable that emits the authentication method
   * @throws Rejects with {@link MyAccountApiError}
   */
  getAuthenticationMethod(id: string): Observable<AuthenticationMethod>;

  /**
   * Deletes the specified authentication method.
   * @param id The ID of the authentication method to delete
   * @returns An Observable that completes once the method is deleted
   * @throws Rejects with {@link MyAccountApiError}
   */
  deleteAuthenticationMethod(id: string): Observable<void>;

  /**
   * Updates the specified authentication method (e.g. name, preferred phone method).
   * @param id The ID of the authentication method to update
   * @param data The fields to update
   * @returns An Observable that emits the updated authentication method
   * @throws Rejects with {@link MyAccountApiError}
   */
  updateAuthenticationMethod(
    id: string,
    data: UpdateAuthenticationMethodRequest
  ): Observable<AuthenticationMethod>;

  /**
   * Starts enrollment of an authentication method.
   * Returns a challenge response containing `auth_session` and type-specific data.
   * Its `type` always matches `options.type`, so you can use it to narrow the
   * response, for example to read the password `policy`.
   * @param options The type of method to enroll and its details
   * @returns An Observable that emits the enrollment challenge response
   * @throws Rejects with {@link MyAccountApiError}
   */
  enrollmentChallenge(
    options: EnrollmentChallengeOptions
  ): Observable<EnrollmentChallengeResponse>;

  /**
   * Completes enrollment by verifying the challenge response.
   * Returns the created `AuthenticationMethod`.
   * @param options The method type and the data that completes the enrollment
   * @returns An Observable that emits the created authentication method
   * @throws Rejects with {@link MyAccountApiError}
   */
  enrollmentVerify(
    options: EnrollmentVerifyOptions
  ): Observable<AuthenticationMethod>;

  /**
   * Returns the current user's profile, including `profile_policy` with
   * per-field edit permissions. Requires the `read:me:profile` scope.
   *
   * Pass `fields` to return only those fields, or set `includeFields: false`
   * to exclude them instead.
   *
   * This feature is currently in [Beta](https://auth0.com/docs/troubleshoot/product-lifecycle/product-release-stages#beta).
   * It might change before General Availability, and Auth0 does not support beta functionality for
   * production use. The feature must be enabled for your tenant.
   * @param options Which profile fields to include or exclude
   * @returns An Observable that emits the user profile
   * @throws Rejects with {@link MyAccountApiError}
   */
  getUserProfile(options?: GetUserProfileOptions): Observable<UserProfile>;

  /**
   * Updates the current user's profile. Only the fields you send are changed.
   * Returns the full updated profile. Requires the `update:me:profile` scope.
   * Angular auth state (`user$`, `idTokenClaims$`) is not updated automatically —
   * call `getAccessTokenSilently({ cacheMode: 'off' })` afterwards to get a new
   * ID token with the updated profile.
   *
   * This feature is currently in [Beta](https://auth0.com/docs/troubleshoot/product-lifecycle/product-release-stages#beta).
   * It might change before General Availability, and Auth0 does not support beta functionality for
   * production use. The feature must be enabled for your tenant.
   * @param data The profile fields to update
   * @returns An Observable that emits the updated profile
   * @throws Rejects with {@link MyAccountApiError}
   */
  updateUserProfile(data: UpdateUserProfileRequest): Observable<UserProfile>;
}
