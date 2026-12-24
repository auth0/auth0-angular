---
name: enterprise-connect
description: Use when adding Enterprise Connect (customer-IdP SSO by email domain) to an app built with @auth0/auth0-angular — provideAuth0 setup, domain discovery, work-email login and federated logout.
metadata:
  library_version: 2.18.0
---

# @auth0/auth0-angular — Enterprise Connect

**Minimum version:** 2.12.0

Discover with the `isFederatedDomain` package export, then call `AuthService.loginWithRedirect` with `login_hint`. A bare `login_hint` redirect for every email is not Enterprise Connect. Auth0's docs call this feature "B2B Connect - Enterprise" (Early Access).

```ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAuth0 } from '@auth0/auth0-angular';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';

bootstrapApplication(AppComponent, {
  providers: [
    provideAuth0({
      domain: environment.auth0Domain,
      clientId: environment.auth0ClientId, // the B2B Integration's
      enterpriseConnect: true, // enables config warnings only
      authorizationParams: { redirect_uri: window.location.origin, scope: 'openid profile email' },
    }),
  ],
});

// src/app/login.component.ts
import { Component, inject } from '@angular/core';
import { AuthService, isFederatedDomain } from '@auth0/auth0-angular';
import { environment } from '../environments/environment';

@Component({ selector: 'app-login', templateUrl: './login.component.html' })
export class LoginComponent {
  private auth = inject(AuthService);

  async onSubmit(email: string) {
    const emailDomain = email.trim().split('@')[1];
    if (emailDomain && (await isFederatedDomain(environment.auth0Domain, emailDomain))) {
      this.auth.loginWithRedirect({ authorizationParams: { login_hint: email.trim() } }).subscribe();
    } else {
      // not federated: continue to the app's existing login
    }
  }

  signOut() { // SDK-authenticated user
    this.auth.logout({ logoutParams: { federated: true, returnTo: `${window.location.origin}/login` } }).subscribe();
  }
}
```

## Gotchas

- `provideAuth0` needs Angular 15+. On NgModule or older apps pass the same options to `AuthModule.forRoot({...})`.
- There is no `startEnterpriseLogin`. `isFederatedDomain` is imported from `@auth0/auth0-angular`; it is not on `AuthService`. It resolves `false` on failure.
- `AuthService` handles the callback in its constructor, and Angular creates it only when something injects it (`provideAuth0` just registers it). Inject it in `AppComponent`, or the `code`/`state` that Auth0 returns to `redirect_uri` is never exchanged. Read `user$` / `idTokenClaims$` (`org_id`) once `isLoading$` is `false`.
- Enterprise Connect issues no refresh token: leave `useRefreshTokens` and `offline_access` out. With `enterpriseConnect: true` the SDK logs a startup warning that they have no effect.
- Validate the `org_id` claim in the returned token before trusting the login.
- If the app's existing login also returns `code`/`state` to another route, set `skipRedirectCallback` for that path (for example `skipRedirectCallback: window.location.pathname === '/other-callback'`). Otherwise `AuthService` tries to exchange them and navigates to `errorPath` when that fails.
- Keep the default in-memory cache: no `cacheLocation: 'localstorage'`.
- Route guards and the sign-out control must handle SDK-authenticated users (`isAuthenticated$`) next to the app's existing session; SDK users sign out through `logout` with `logoutParams.federated: true`. Without it the enterprise IdP session stays alive, and the SDK logs a warning when `enterpriseConnect` is set and `federated: true` is missing.

Tenant setup (the B2B Integration, Local Resource Discovery, organizations and SSO tickets), the shared flow and logout rules, and the protocol values (`login_hint`, `org_id`, `federated`) are SDK-independent and not covered here.
