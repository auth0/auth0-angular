---
name: mfa
description: Use when adding MFA or step-up to an Angular app built with @auth0/auth0-angular — popup step-up via Universal Login, or a custom-UI MFA API flow.
metadata:
  library_version: 2.18.0
---

# @auth0/auth0-angular — MFA

**Minimum version:** 2.9.0. The MFA API flow is Early Access; the tenant must be enabled.

Default to popup step-up (Flow 1). Use the MFA API (Flow 2) only when you need a custom enroll/challenge UI. Everything is on `AuthService` (constructor DI; all types import from `@auth0/auth0-angular`); calls return Observables. `interactiveErrorHandler` is accepted by `provideAuth0()` through `Auth0ClientOptions` inheritance from spa-js.

## Flow 1 — popup step-up (default)

Not `acr_values`/`max_age`: with `interactiveErrorHandler: 'popup'`, `getAccessTokenSilently()` opens a Universal Login popup on `mfa_required`. It works with or without `useRefreshTokens`, but without it the step-up is detected on the silent `/authorize` iframe call, which needs third-party cookie access and fails in browsers that block it (Safari, Brave, etc.). Keep `useRefreshTokens: true`.

```ts
provideAuth0({
  domain: 'YOUR_DOMAIN',
  clientId: 'YOUR_CLIENT_ID',
  authorizationParams: { redirect_uri: window.location.origin, audience: 'https://api.example.com/' },
  useRefreshTokens: true, // recommended for popup step-up (avoids the third-party-cookie iframe); required for the MFA API flow
  interactiveErrorHandler: 'popup',
})
```

Request the API `audience` plus the high-value `scope`, and proceed only after the call resolves:

```ts
import { firstValueFrom } from 'rxjs';
import { PopupOpenError, PopupCancelledError, PopupTimeoutError } from '@auth0/auth0-angular';

// in a component with `constructor(private auth: AuthService) {}`
async transferFunds(): Promise<void> {
  try {
    await firstValueFrom(this.auth.getAccessTokenSilently({
      authorizationParams: { audience: 'https://api.example.com/', scope: 'transfer:funds' },
    }));
  } catch (err) {
    if (err instanceof PopupOpenError || err instanceof PopupCancelledError || err instanceof PopupTimeoutError) return; // abort
    throw err;
  }
  // reached only after step-up succeeded
}
```

Don't check `amr` in the browser; the API enforces the scope server-side.

## Flow 2 — MFA API (custom UI)

Needs `useRefreshTokens: true`: only the refresh-token path returns an `mfa_token`. Don't set `interactiveErrorHandler: 'popup'` here: it intercepts `mfa_required` and opens the popup instead of emitting the error. `getAccessTokenSilently()` emits `MfaRequiredError` (from `@auth0/auth0-angular`) with `mfa_token` and mutually exclusive `mfa_requirements` (`.enroll[]` or `.challenge[]`); catch it with `catchError`.

- `auth.mfa.getAuthenticators(mfaToken)` → `Observable<Authenticator[]>` (`{ id, authenticatorType: 'otp'|'oob'|'recovery-code', oobChannel?, active, name? }`)
- `auth.mfa.getEnrollmentFactors(mfaToken)` → `Observable<{ type }[]>`: the server's `mfa_requirements.enroll` entries (`type` is a plain `string`). Don't pass `type` straight to `enroll`: map it to a `factorType`, because the challenge-type names (`phone`, `push-notification`, ...) differ from `factorType` (`sms`, `voice`, `push`, ...).
- `auth.mfa.enroll({ mfaToken, factorType: 'otp'|'sms'|'email'|'voice'|'push' })` → OTP: `{ barcodeUri, secret, recoveryCodes? }`; OOB: `{ oobCode }` (`phoneNumber` E.164 for sms/voice, `email` for email)
- `auth.mfa.challenge({ mfaToken, challengeType: 'otp'|'oob', authenticatorId })` → `Observable<{ challengeType, oobCode?, bindingMethod? }>` (`oobCode` only for `'oob'`); pick the type from the authenticator's `authenticatorType`. Challenge an enrolled `oob` factor (sms, voice, email, push) before verify: the challenge triggers delivery and returns the `oobCode` that verify needs. For `otp` the challenge is optional: go straight to `verify({ mfaToken, otp })`. A just-enrolled factor verifies with its enrollment response. A `'recovery-code'` authenticator is never challenged: go straight to `verify({ mfaToken, recoveryCode })`.
- `auth.mfa.verify({ mfaToken, otp })` / `({ mfaToken, oobCode, bindingCode })` / `({ mfaToken, recoveryCode })` → `Observable<TokenEndpointResponse>`, cached in the SDK. A recovery-code verify may return a new `recovery_code`; show it once.

`verify()` does not update auth state; chain `getAccessTokenSilently()` after a successful verify so `isAuthenticated$`/`user$` update. Pass the same `authorizationParams` (`audience`, `scope`) as the call that raised `MfaRequiredError`: `verify()` saves the tokens under that audience and scope, and the cache is looked up by the same pair.

Errors: `MfaRequiredError`, `MfaVerifyError`, `MfaChallengeError`, `MfaEnrollmentError`, `MfaListAuthenticatorsError`, `MfaEnrollmentFactorsError`.

## Gotchas

- `provideAuth0` needs Angular 15+. On NgModule or older apps pass the same options to `AuthModule.forRoot({...})`.
- Treat `mfa_token` as a bearer credential: never put it in a URL, never log it, keep it only in memory briefly.
- Show `barcodeUri`, the OTP `secret` and recovery codes once; never persist them.
- The SDK keeps the MFA context (scope, audience, `mfa_requirements`) in memory only, keyed by `mfa_token`, for 10 minutes, and removes it after a successful `verify()`. `getAuthenticators`, `getEnrollmentFactors` and `verify` fail without it (`MfaListAuthenticatorsError` with `invalid_request`; `MfaEnrollmentFactorsError` and `MfaVerifyError` with `mfa_context_not_found`), for example after a page reload or full-page redirect, or after 10 minutes. `enroll` and `challenge` don't read it. Recover by repeating the original `getAccessTokenSilently()` call to get a fresh `mfa_token`.
- `getAccessTokenSilently()` also emits `MfaRequiredError` on `auth.error$`; don't let a global `error$` handler show it as a failure. The `auth.mfa.*` calls don't write to `error$`.
- `AuthHttpInterceptor` fetches tokens through spa-js directly, not through `AuthService.getAccessTokenSilently()`. With `interactiveErrorHandler: 'popup'` the popup opens from inside the HTTP call, and `PopupOpenError` is thrown if the browser blocks it. Without the handler (Flow 2) the request errors with `MfaRequiredError`: catch it on the `HttpClient` call.

Tenant MFA setup, the step-up protocol values (`acr_values`, `max_age=0`), `amr` claim values, and MFA error codes are SDK-independent and not covered here.
