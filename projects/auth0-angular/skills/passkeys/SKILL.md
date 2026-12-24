---
name: passkeys
description: Use when adding passkey sign-up/sign-in to an app built with @auth0/auth0-angular — in-app passkey buttons via the AuthService passkey API, or hosted Universal Login passkeys.
metadata:
  library_version: 2.18.0
---

# @auth0/auth0-angular — Passkeys

**Minimum version:** 2.10.0 (`passkey.continueSignup` for identifier verification: 2.14.0).

With Universal Login passkeys enabled on the connection, the existing `loginWithRedirect` needs no change. For passkey sign-up/sign-in inside the app's own UI, use `AuthService.passkey.signup` / `passkey.login`.

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAuth0, AuthService } from '@auth0/auth0-angular';

bootstrapApplication(AppComponent, {
  providers: [
    provideAuth0({
      domain: 'YOUR_CUSTOM_DOMAIN',
      clientId: 'YOUR_CLIENT_ID',
      authorizationParams: { redirect_uri: window.location.origin },
      useRefreshTokens: true,
    }),
  ],
});

// in a component/service with `private auth: AuthService`
this.auth.passkey.signup({ email }).subscribe();  // or: this.auth.passkey.login().subscribe();
```

## Gotchas

- `provideAuth0` needs Angular 15+. On NgModule or older apps pass the same options to `AuthModule.forRoot({...})`.
- `useRefreshTokens: true` is required, and Refresh Token Rotation must be on for the application. A passkey login sets no Auth0 session cookie, so without it silent token calls fail with `login_required` or return another session's user.
- The passkey methods return cold observables: nothing runs until you subscribe.
- With identifier verification enabled on the connection, `passkey.signup()` errors with `PasskeyVerificationRequiredError`. Collect a code for every identifier in `error.verificationRequired` and pass them all: `passkey.continueSignup({ email: code }).subscribe()`, or `{ email: emailCode, phone: phoneCode }` when both are listed (2.14.0+).
- The pending signup is kept in memory only. After a page reload `continueSignup()` fails with `PasskeyError` code `no_pending_signup`: call `signup()` again.
- A wrong code makes `continueSignup()` fail with a retryable `PasskeyGetTokenError` (`isRetryable: true`). Ask for new codes for `error.verificationRequired` and call `continueSignup()` again; the same passkey is reused, so the user isn't prompted again. A missing or empty code fails with `PasskeyError` code `missing_verification_code` and also keeps the pending signup.
- `PasskeyError` codes: `passkey_not_supported` (no WebAuthn in the browser) and `passkey_cancelled` (no credential returned). When the user dismisses the browser's prompt, the browser's own `NotAllowedError` reaches the caller unwrapped.
- Every passkey error is also emitted on `auth.error$`, including the expected `PasskeyVerificationRequiredError` and the retryable `PasskeyGetTokenError`. Don't let a global `error$` handler show those two as failures.

Tenant passkey setup (custom domain, passkey grant, connection settings, device settings), the shared protocol and the My Account enrollment prerequisites are SDK-independent and not covered here.
