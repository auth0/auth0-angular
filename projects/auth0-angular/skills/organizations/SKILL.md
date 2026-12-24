---
name: organizations
description: Use when adding Auth0 Organizations to an Angular app built with @auth0/auth0-angular — org login, accepting invitation links, and reading org_id.
metadata:
  library_version: 2.18.0
---

# @auth0/auth0-angular — Organizations

**Minimum version:** 2.0.0.

Pass `organization` and `invitation` inside `authorizationParams`; the invitation route forwards the link's own `organization`.

```ts
// provideAuth0({ ..., authorizationParams: { organization: 'org_abc123' } }) or AuthModule.forRoot({...}) sets a default; a per-call value overrides it
this.auth.loginWithRedirect({
  authorizationParams: invitation && organization ? { organization, invitation } : { organization: 'org_abc123' },
});
this.auth.user$.subscribe((user) => { const orgId = user?.org_id; });
```

## Gotchas

- Read `invitation` and `organization` from the query string (`URLSearchParams` or `ActivatedRoute.snapshot.queryParamMap`), not route params (`snapshot.params`). The link looks like `https://myapp.com/login?invitation=...&organization=...&organization_name=...`.
- Don't put the invitation route behind `AuthGuard`: the guard calls `loginWithRedirect` with only `appState`, so `invitation` is dropped (a config-default `organization` still applies).
- When `organization` is set, per call or as the config default, the SDK checks the ID token. A value starting with `org_` must equal the `org_id` claim; any other value is lowercased and compared with the `org_name` claim. A missing or mismatched claim fails the login with an error on `error$`.

Tenant setup (application organization settings, connections, invitation prerequisites) is SDK-independent and not covered here.
