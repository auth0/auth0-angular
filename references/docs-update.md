# Docs Update Rules

## Tracked Docs

| Doc | Exists | Covers |
|-----|--------|--------|
| `README.md` | ✅ | Installation, `ng add`, configuration (`provideAuth0`, `AuthModule.forRoot`), quick-start login/logout, API reference link |
| `EXAMPLES.md` | ✅ | Code samples for login, logout, guard, interceptor, token exchange, DPoP, online access, MFA, passkeys, MyAccount API, standalone components |
| `projects/auth0-angular/skills/<feature>/SKILL.md` | ✅ | Agent guidance per feature (`mfa`, `organizations`, `passkeys`, `enterprise-connect`): minimum version, the working call sequence, gotchas |

## Code-to-Docs Mapping

| When this changes | Update these docs |
|-------------------|-------------------|
| Public API surface (anything in `projects/auth0-angular/src/public-api.ts`) | `README.md` (API reference section), `EXAMPLES.md` (affected samples) |
| Configuration options (`AuthConfig`, `HttpInterceptorConfig`) | `README.md` (configuration section) |
| Auth flow (login, logout, token handling, callback) | `README.md` (getting started / quick-start), `EXAMPLES.md` (affected examples) |
| Install command or `ng add` schematic | `README.md` (installation section) |
| Any new public method or exported type added | `EXAMPLES.md` (add a usage sample) |
| Any public method or exported type renamed or removed | `README.md` + `EXAMPLES.md` (remove/update all references) |
| New integration pattern (DPoP, passkeys, MFA, MyAccount, token exchange) | `EXAMPLES.md` (add integration example) |
| Behaviour, API, option, default, or error of a feature that has a skill | `projects/auth0-angular/skills/<feature>/SKILL.md`: code sample, Gotchas, and the **Minimum version** line (the release the change ships in) |
| API of a feature that has a skill removed, renamed, or deprecated | `projects/auth0-angular/skills/<feature>/SKILL.md`: remove or replace every mention; a skill must never describe an API that no longer exists |
| `@auth0/auth0-spa-js` dependency bump that changes how a feature that has a skill behaves | `projects/auth0-angular/skills/<feature>/SKILL.md`: any spa-js version condition in the text |

Skills: edit only the affected `skills/<feature>/SKILL.md`. Skip it when the change doesn't alter how the feature is used (refactors, internal fixes, tests). Don't edit `metadata.library_version` by hand; it is set at release. A new skill must be listed in `.shiprc` `files` with the `library_version: {MAJOR}.{MINOR}.{PATCH}` pattern, or the release won't bump it; `projects/auth0-angular/src/skills.spec.ts` fails when it is missing.
