# Change Log

## [v2.18.0](https://github.com/auth0/auth0-angular/tree/v2.18.0) (2026-12-18)
[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.17.0...v2.18.0)

**Added**
- feat(myaccount): support password management and export PasswordPolicy [\#1162](https://github.com/auth0/auth0-angular/pull/1162) ([siddhikotak](https://github.com/siddhikotak))

**Note:** an empty, missing or malformed `domain` now throws when the client is created, instead of failing on the first request.

## [v2.17.0](https://github.com/auth0/auth0-angular/tree/v2.17.0) (2026-12-02)
[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.16.0...v2.17.0)

**Added**
- feat: export NetworkError from auth0-spa-js [\#1142](https://github.com/auth0/auth0-angular/pull/1142) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

**Note:** this release requires auth0-spa-js 2.31.0, so token request timeouts now throw `TimeoutError` with the message `Timeout`. `NetworkError` and `TimeoutError` both extend `GenericError`, so catch-all `instanceof GenericError` checks now match them.

## [v2.16.0](https://github.com/auth0/auth0-angular/tree/v2.16.0) (2026-11-13)
[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.15.0...v2.16.0)

**Added**
- feat(auth): add revokeRefreshToken method and update examples [\#1126](https://github.com/auth0/auth0-angular/pull/1126) ([siddhikotak](https://github.com/siddhikotak))

## [v2.15.0](https://github.com/auth0/auth0-angular/tree/v2.15.0) (2026-10-30)
[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.14.0...v2.15.0)

**Added**
- feat(myaccount): add getUserProfile and updateUserProfile methods [\#1119](https://github.com/auth0/auth0-angular/pull/1119) ([siddhikotak](https://github.com/siddhikotak))

## [v2.14.0](https://github.com/auth0/auth0-angular/tree/v2.14.0) (2026-10-27)
[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.13.0...v2.14.0)

**Added**
- feat: add granular passkey APIs for signup and login [\#1114](https://github.com/auth0/auth0-angular/pull/1114) ([siddhikotak](https://github.com/siddhikotak))
- feat: add identifier verification support for passkey signup [\#1106](https://github.com/auth0/auth0-angular/pull/1106) ([siddhikotak](https://github.com/siddhikotak))
- feat: enforce IPSIE session_expiry ceiling on local session lifetime [\#1098](https://github.com/auth0/auth0-angular/pull/1098) ([siddhikotak](https://github.com/siddhikotak))

## [v2.13.0](https://github.com/auth0/auth0-angular/tree/v2.13.0) (2026-09-28)
[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.12.0...v2.13.0)

**Added**
- feat: add Experiment Center variant override support [\#1055](https://github.com/auth0/auth0-angular/pull/1055) ([siddhikotak](https://github.com/siddhikotak))

## [v2.12.0](https://github.com/auth0/auth0-angular/tree/v2.12.0) (2026-09-17)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.11.0...v2.12.0)

**⚠️ BREAKING CHANGES**

- fix: align getAccessTokenSilently return type with auth0-spa-js [\#1043](https://github.com/auth0/auth0-angular/pull/1043) ([gyaneshgouraw](https://github.com/gyaneshgouraw))

**Added**

- feat: add Enterprise Connect support [\#1017](https://github.com/auth0/auth0-angular/pull/1017) ([gyaneshgouraw](https://github.com/gyaneshgouraw))

**Fixed**

- fix: remove @angular/animations and @angular/platform-browser-dynamic [\#1007](https://github.com/auth0/auth0-angular/pull/1007) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.11.0](https://github.com/auth0/auth0-angular/tree/v2.11.0) (2026-07-20)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.10.1...v2.11.0)

**Added**

- feat: add support for Online Access (Online Refresh Tokens) [\#934](https://github.com/auth0/auth0-angular/pull/934) ([NandanPrabhu](https://github.com/NandanPrabhu))

## [v2.10.1](https://github.com/auth0/auth0-angular/tree/v2.10.1) (2026-07-08)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.10.0...v2.10.1)

**Fixed**

- fix: handle undefined token response in allowAnonymous interceptor [\#935](https://github.com/auth0/auth0-angular/pull/935) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))
- fix: handle interaction_required in allowAnonymous interceptor [\#933](https://github.com/auth0/auth0-angular/pull/933) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.10.0](https://github.com/auth0/auth0-angular/tree/v2.10.0) (2026-07-03)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.9.0...v2.10.0)

**Added**

- feat: add Passkey and MyAccount API support [\#927](https://github.com/auth0/auth0-angular/pull/927) ([cschetan77](https://github.com/cschetan77))

## [v2.9.0](https://github.com/auth0/auth0-angular/tree/v2.9.0) (2026-04-28)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.8.1...v2.9.0)

**Added**

- feat: add Multi-Factor Authentication (MFA) support [\#909](https://github.com/auth0/auth0-angular/pull/909) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.8.1](https://github.com/auth0/auth0-angular/tree/v2.8.1) (2026-04-17)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.8.0...v2.8.1)

**Changed**

- chore(deps): bump @auth0/auth0-spa-js from 2.11.0 to 2.19.2 [\#907](https://github.com/auth0/auth0-angular/pull/907) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.8.0](https://github.com/auth0/auth0-angular/tree/v2.8.0) (2026-03-31)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.7.0...v2.8.0)

**Added**

- Native to Web SSO support (via [auth0-spa-js v2.18.0](https://github.com/auth0/auth0-spa-js/releases/tag/v2.18.0))

**Changed**

- build(deps): bump @auth0/auth0-spa-js from 2.18.2 to 2.18.3 [\#878](https://github.com/auth0/auth0-angular/pull/878) ([dependabot[bot]](https://github.com/apps/dependabot))
- build(deps): bump @auth0/auth0-spa-js from 2.18.0 to 2.18.2 [\#872](https://github.com/auth0/auth0-angular/pull/872) ([dependabot[bot]](https://github.com/apps/dependabot))
- build(deps): bump @auth0/auth0-spa-js from 2.17.1 to 2.18.0 [\#865](https://github.com/auth0/auth0-angular/pull/865) ([dependabot[bot]](https://github.com/apps/dependabot))
- build(deps): bump @auth0/auth0-spa-js from 2.17.0 to 2.17.1 [\#860](https://github.com/auth0/auth0-angular/pull/860) ([dependabot[bot]](https://github.com/apps/dependabot))

## [v2.7.0](https://github.com/auth0/auth0-angular/tree/v2.7.0) (2026-02-25)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.6.0...v2.7.0)

**Added**

- feat: add connected accounts callback handling [\#817](https://github.com/auth0/auth0-angular/pull/817) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.6.0](https://github.com/auth0/auth0-angular/tree/v2.6.0) (2026-02-05)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.5.0...v2.6.0)

**Added**

- feat: add loginWithCustomTokenExchange method [\#799](https://github.com/auth0/auth0-angular/pull/799) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

**Changed**

- feat: use makeEnvironmentProviders to prevent provideAuth0 component-level usage at compile time [\#785](https://github.com/auth0/auth0-angular/pull/785) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.5.0](https://github.com/auth0/auth0-angular/tree/v2.5.0) (2026-01-13)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.4.1...v2.5.0)

**Added**

- feat: add connectAccountWithRedirect method to AuthService [\#767](https://github.com/auth0/auth0-angular/pull/767) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.4.1](https://github.com/auth0/auth0-angular/tree/v2.4.1) (2026-01-08)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.4.0...v2.4.1)

**Fixed**

- fix: handle detailedResponse in HTTP interceptor (#731) [\#752](https://github.com/auth0/auth0-angular/pull/752) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.4.0](https://github.com/auth0/auth0-angular/tree/v2.4.0) (2025-12-23)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.3.0...v2.4.0)

**Added**

- feat: add DPoP support with fetcher API [\#732](https://github.com/auth0/auth0-angular/pull/732) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.3.0](https://github.com/auth0/auth0-angular/tree/v2.3.0) (2025-09-10)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.2.3...v2.3.0)

**Added**

- Update Angular to Angular 18 [\#675](https://github.com/auth0/auth0-angular/pull/675) ([frederikprijck](https://github.com/frederikprijck))
- Incorporate observable of loginWithRedirect in observable returned by AuthGuard [\#660](https://github.com/auth0/auth0-angular/pull/660) ([Mobe91](https://github.com/Mobe91))
- Add Skip the Auth0 login page to FAQ [\#661](https://github.com/auth0/auth0-angular/pull/661) ([frederikprijck](https://github.com/frederikprijck))

## [v2.2.3](https://github.com/auth0/auth0-angular/tree/v2.2.3) (2024-01-15)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.2.2...v2.2.3)

**Changed**

- Export AbstractNavigator [\#564](https://github.com/auth0/auth0-angular/pull/564) ([frederikprijck](https://github.com/frederikprijck))

## [v2.2.2](https://github.com/auth0/auth0-angular/tree/v2.2.2) (2023-12-12)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.2.1...v2.2.2)

**Changed**

- Update Auth0-SPA-JS [\#546](https://github.com/auth0/auth0-angular/pull/546) ([frederikprijck](https://github.com/frederikprijck))

## [v2.2.1](https://github.com/auth0/auth0-angular/tree/v2.2.1) (2023-07-24)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.2.0...v2.2.1)

**Fixed**

- Do not crash when getTokenSilently returns null [\#458](https://github.com/auth0/auth0-angular/pull/458) ([frederikprijck](https://github.com/frederikprijck))

## [v2.2.0](https://github.com/auth0/auth0-angular/tree/v2.2.0) (2023-07-13)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.1.0...v2.2.0)

**Added**

- Support Organization Name [\#453](https://github.com/auth0/auth0-angular/pull/453) ([frederikprijck](https://github.com/frederikprijck))

## [v2.1.0](https://github.com/auth0/auth0-angular/tree/v2.1.0) (2023-04-03)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.0.2...v2.1.0)

**Added**

- Add API for standalone and functional approaches [\#445](https://github.com/auth0/auth0-angular/pull/445) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- Return jsdoc for `AuthClientConfig` [\#440](https://github.com/auth0/auth0-angular/pull/440) ([AlexElin](https://github.com/AlexElin))

## [v2.0.2](https://github.com/auth0/auth0-angular/tree/v2.0.2) (2023-03-10)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.0.1...v2.0.2)

**Fixed**

- Correctly expose Error types from Auth0-SPA-JS [\#436](https://github.com/auth0/auth0-angular/pull/436) ([frederikprijck](https://github.com/frederikprijck))
- Ensure allowAnonymous works with missing_refresh_token [\#430](https://github.com/auth0/auth0-angular/pull/430) ([frederikprijck](https://github.com/frederikprijck))

## [v2.0.1](https://github.com/auth0/auth0-angular/tree/v2.0.1) (2023-01-25)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v2.0.0...v2.0.1)

**Fixed**

- Ensure AuthConfigService is exported before AuthClientConfig [\#413](https://github.com/auth0/auth0-angular/pull/413) ([frederikprijck](https://github.com/frederikprijck))

## [v2.0.0](https://github.com/auth0/auth0-angular/tree/v2.0.0) (2023-01-19)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.11.0...v2.0.0)

Auth0-Angular v2 includes many significant changes compared to v1:

- Remove polyfills from bundles
- Introduce `authorizationParams` and `logoutParams` to hold properties sent to Auth0
- Remove `buildAuthorizeUrl` and `buildLogoutUrl`
- Remove `redirectMethod`, and replace by `openUrl`
- Remove `localOnly` from `logout` in favor of `openUrl`
- Ensure `logout` returns an Onservable instead of a Promise
- Rework `ignoreCache` to `cacheMode` and introduce `cache-only`
- Use form-encoded data by default
- Do not fallback to refreshing tokens via iframe method by default
- `getUser` and `getIdTokenClaims` are removed
- Remove `advancedOptions.defaultScope` and replace with `scope`

As with any major version bump, v2 of Auth0-Angular contains a set of breaking changes. **Please review [the migration guide](./MIGRATION_GUIDE.md) thoroughly to understand the changes required to migrate your application to v2.**

## [v2.0.0-beta.0](https://github.com/auth0/auth0-angular/tree/v2.0.0-beta.0) (2022-12-13)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.11.0...v2.0.0-beta.0)

Auth0-Angular v2 includes many significant changes compared to v1:

- Remove polyfills from bundles
- Introduce `authorizationParams` and `logoutParams` to hold properties sent to Auth0
- Remove `buildAuthorizeUrl` and `buildLogoutUrl`
- Remove `redirectMethod`, and replace by `openUrl`
- Remove `localOnly` from `logout` in favor of `openUrl`
- Ensure `logout` returns an Onservable instead of a Promise
- Rework `ignoreCache` to `cacheMode` and introduce `cache-only`
- Use form-encoded data by default
- Do not fallback to refreshing tokens via iframe method by default
- `getUser` and `getIdTokenClaims` are removed
- Remove `advancedOptions.defaultScope` and replace with `scope`

As with any major version bump, v2 of Auth0-Angular contains a set of breaking changes. **Please review [the migration guide](./MIGRATION_GUIDE.md) thoroughly to understand the changes required to migrate your application to v2.**

## [v1.11.1](https://github.com/auth0/auth0-angular/tree/v1.11.1) (2022-11-17)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.11.0...v1.11.1)

**Changed**

- Add support for Angular 15 [\#381](https://github.com/auth0/auth0-angular/pull/381) ([frederikprijck](https://github.com/frederikprijck))

## [v1.11.0](https://github.com/auth0/auth0-angular/tree/v1.11.0) (2022-10-03)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.10.1...v1.11.0)

**Changed**

- Do not disable Ivy but use compilationMode partial [\#345](https://github.com/auth0/auth0-angular/pull/345) ([frederikprijck](https://github.com/frederikprijck))

Note: This release drops support for Angular <12 as [those versions are no longer supported by Google themselves](https://angular.io/guide/releases#actively-supported-versions). [[Read more ...](https://github.com/auth0/angular2-jwt/issues/712#issuecomment-1265009015)]

## [v1.10.1](https://github.com/auth0/auth0-angular/tree/v1.10.1) (2022-07-26)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.10.0...v1.10.1)

**Fixed**

- Emit error after navigation when error occurs [\#329](https://github.com/auth0/auth0-angular/pull/329) ([frederikprijck](https://github.com/frederikprijck))

## [v1.10.0](https://github.com/auth0/auth0-angular/tree/v1.10.0) (2022-06-08)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.9.0...v1.10.0)

**Added**

- [SDK-3415] Allow to disable the use of silent auth when using Refresh Tokens [\#308](https://github.com/auth0/auth0-angular/pull/308) ([frederikprijck](https://github.com/frederikprijck))
- Add support for Angular 14 [\#315](https://github.com/auth0/auth0-angular/pull/315) ([frederikprijck](https://github.com/frederikprijck))

**Changed**

- Send Angular Version as part of auth0Client header [\#309](https://github.com/auth0/auth0-angular/pull/309) ([frederikprijck](https://github.com/frederikprijck))

## [v1.9.0](https://github.com/auth0/auth0-angular/tree/v1.9.0) (2022-02-14)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.8.2...v1.9.0)

**Added**

- [SDK-3101] Support user and claims for non-default audiences [\#276](https://github.com/auth0/auth0-angular/pull/276) ([frederikprijck](https://github.com/frederikprijck))

## [v1.8.2](https://github.com/auth0/auth0-angular/tree/v1.8.2) (2022-01-11)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.8.1...v1.8.2)

**Fixed**

- Update Auth0-SPA-JS to the latest version [\#260](https://github.com/auth0/auth0-angular/pull/260) ([frederikprijck](https://github.com/frederikprijck))

## [v1.8.1](https://github.com/auth0/auth0-angular/tree/v1.8.1) (2021-12-07)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.8.0...v1.8.1)

**Changed**

- App state interface [\#240](https://github.com/auth0/auth0-angular/pull/240) ([4javier](https://github.com/4javier))
- Update peerDependencies to support Angular 13 [\#243](https://github.com/auth0/auth0-angular/pull/243) ([frederikprijck](https://github.com/frederikprijck))
- Export IdToken and User types [\#237](https://github.com/auth0/auth0-angular/pull/237) ([4javier](https://github.com/4javier))

**Fixed**

- Add missing angular/router to peerDependencies [\#242](https://github.com/auth0/auth0-angular/pull/242) ([klaascuvelier](https://github.com/klaascuvelier))

## [v1.8.0](https://github.com/auth0/auth0-angular/tree/v1.8.0) (2021-10-27)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.7.0...v1.8.0)

**Added**

- Bump SPA to 1.19.2 and implement detailed token response [\#231](https://github.com/auth0/auth0-angular/pull/231) ([frederikprijck](https://github.com/frederikprijck))
- Add connection property to auth.config.ts [\#223](https://github.com/auth0/auth0-angular/pull/223) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v1.7.0](https://github.com/auth0/auth0-angular/tree/v1.7.0) (2021-09-20)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.6.2...v1.7.0)

**Added**

- Bump Auth0-SPA-JS to 1.18.0 [\#218](https://github.com/auth0/auth0-angular/pull/218) ([frederikprijck](https://github.com/frederikprijck))

## [v1.6.2](https://github.com/auth0/auth0-angular/tree/v1.6.2) (2021-09-15)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.6.1...v1.6.2)

**Fixed**

- [SDK-2786] Ensure SDK works when useHash is true [\#215](https://github.com/auth0/auth0-angular/pull/215) ([frederikprijck](https://github.com/frederikprijck))

## [v1.6.1](https://github.com/auth0/auth0-angular/tree/v1.6.1) (2021-09-10)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.6.0...v1.6.1)

**Fixed**

- Do not redirect AuthGuard when user is already authenticated [\#209](https://github.com/auth0/auth0-angular/pull/209) ([frederikprijck](https://github.com/frederikprijck))
- Expose internal classes and Injection Tokens [\#190](https://github.com/auth0/auth0-angular/pull/190) ([frederikprijck](https://github.com/frederikprijck))

## [v1.6.0](https://github.com/auth0/auth0-angular/tree/v1.6.0) (2021-07-14)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.6.0...v1.6.0)

**Added**

- [SDK-2603] Expose custom caching options from Auth0 SPA SDK [\#175](https://github.com/auth0/auth0-angular/pull/175) ([stevehobbsdev](https://github.com/stevehobbsdev))
- App State Observable [\#168](https://github.com/auth0/auth0-angular/pull/168) ([fearnycompknowhow](https://github.com/fearnycompknowhow))

**Fixed**

- [SDK-2635] Avoid emitting error when calling endpoints using allowAnonymous [\#180](https://github.com/auth0/auth0-angular/pull/180) ([frederikprijck](https://github.com/frederikprijck))

## [v1.5.1](https://github.com/auth0/auth0-angular/tree/v1.5.1) (2021-05-25)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.5.0...v1.5.1)

**Changed**

- Modified the allowed Angular version range to accept Angular 12 [\#158](https://github.com/auth0/auth0-angular/pull/158) ([frederikprijck](https://github.com/frederikprijck))

## [v1.5.0](https://github.com/auth0/auth0-angular/tree/v1.5.0) (2021-05-06)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.4.1...v1.5.0)

**Added**

- [SDK-2542] Expose methods from Auth0 SPA SDK [\#150](https://github.com/auth0/auth0-angular/pull/150) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v1.4.1](https://github.com/auth0/auth0-angular/tree/v1.4.1) (2021-04-13)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.4.0...v1.4.1)

**Added**

- [SDK-2482] Add allowAnonymous option to HttpInterceptor config [\#145](https://github.com/auth0/auth0-angular/pull/145) ([frederikprijck](https://github.com/frederikprijck))

**Changed**

- Remove unnecessary returns from tap [\#141](https://github.com/auth0/auth0-angular/pull/141) ([sorohan](https://github.com/sorohan))
- Only emit user$ and idTokenClaims$ when login, logout or token changed [\#131](https://github.com/auth0/auth0-angular/pull/131) ([frederikprijck](https://github.com/frederikprijck))

## [v1.4.0](https://github.com/auth0/auth0-angular/tree/v1.4.0) (2021-03-25)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.3.2...v1.4.0)

**Added**

- [SDK-2390] Add Support for Organizations [\#135](https://github.com/auth0/auth0-angular/pull/135) ([frederikprijck](https://github.com/frederikprijck))
- Add uriMatcher to HttpInterceptorRouteConfig [\#122](https://github.com/auth0/auth0-angular/pull/122) ([frederikprijck](https://github.com/frederikprijck))

**Changed**

- Update State when error occurs while getting token [\#124](https://github.com/auth0/auth0-angular/pull/124) ([frederikprijck](https://github.com/frederikprijck))
- Enable strict mode [\#123](https://github.com/auth0/auth0-angular/pull/123) ([AlexElin](https://github.com/AlexElin))

## [v1.3.2](https://github.com/auth0/auth0-angular/tree/v1.3.2) (2021-01-21)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.3.1...v1.3.2)

**Changed**

- Record getToken errors in the errors\$ observable [\#104](https://github.com/auth0/auth0-angular/pull/104) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- Ensure isAuthenticated always pulls live value from SPA JS SDK [\#109](https://github.com/auth0/auth0-angular/pull/109) ([frederikprijck](https://github.com/frederikprijck))

## [v1.3.1](https://github.com/auth0/auth0-angular/tree/v1.3.1) (2020-12-18)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.3.0...v1.3.1)

**Changed**

- Update dependencies to Angular 11 [\#101](https://github.com/auth0/auth0-angular/pull/101) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- [SDK-2189] Update State after renewing tokens [\#100](https://github.com/auth0/auth0-angular/pull/100) ([frederikprijck](https://github.com/frederikprijck))

**Security**

- Bump highlight.js from 10.1.2 to 10.4.1 [\#99](https://github.com/auth0/auth0-angular/pull/99) ([dependabot[bot]](https://github.com/apps/dependabot))

## [v1.3.0](https://github.com/auth0/auth0-angular/tree/v1.3.0) (2020-12-03)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.2.0...v1.3.0)

**Added**

- [SDK-2161] Allow to skip the redirect callback [\#86](https://github.com/auth0/auth0-angular/pull/86) ([frederikprijck](https://github.com/frederikprijck))
- [SDK-2139] Add errorPath configuration [\#84](https://github.com/auth0/auth0-angular/pull/84) ([frederikprijck](https://github.com/frederikprijck))

**Changed**

- Bump auth0-spa-js to 1.13.4 [\#95](https://github.com/auth0/auth0-angular/pull/95) ([frederikprijck](https://github.com/frederikprijck))
- Do not send httpInterceptor to Auth0Client constructor [\#91](https://github.com/auth0/auth0-angular/pull/91) ([frederikprijck](https://github.com/frederikprijck))
- Update peer dependencies to include Angular 9 and 11 [\#85](https://github.com/auth0/auth0-angular/pull/85) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- [SDK-2140] Emit null for user and idTokenClaims when logged out [\#90](https://github.com/auth0/auth0-angular/pull/90) ([frederikprijck](https://github.com/frederikprijck))

**Security**

- Update dependencies [\#77](https://github.com/auth0/auth0-angular/pull/77) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v1.2.0](https://github.com/auth0/auth0-angular/tree/v1.2.0) (2020-10-22)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.1.0...v1.2.0)

**Added**

- Get ID Token claims [\#69](https://github.com/auth0/auth0-angular/pull/69) ([7opf](https://github.com/7opf))

**Fixed**

- Ensure interceptor uses AuthClientConfig [\#71](https://github.com/auth0/auth0-angular/pull/71) ([frederikprijck](https://github.com/frederikprijck))
- Swap useFactory for useValue when providing AuthConfigService [\#67](https://github.com/auth0/auth0-angular/pull/67) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v1.1.0](https://github.com/auth0/auth0-angular/tree/v1.1.0) (2020-10-14)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v1.0.0...v1.1.0)

**Added**

- [SDK-1976] Dynamic configuration (alternative to AuthModule.forRoot) [\#62](https://github.com/auth0/auth0-angular/pull/62) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v1.0.0](https://github.com/auth0/auth0-angular/tree/v1.0.0) (2020-09-16)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v0.2.1...v1.0.0)

**Added**

- Add error handling capability [\#51](https://github.com/auth0/auth0-angular/pull/51) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1921] ng-add support [\#49](https://github.com/auth0/auth0-angular/pull/49) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1931] Add information regarding use inside Angular Universal projects [\#46](https://github.com/auth0/auth0-angular/pull/46) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1931] Add support for canActivateChild and canLoad in AuthGuard [\#45](https://github.com/auth0/auth0-angular/pull/45) ([stevehobbsdev](https://github.com/stevehobbsdev))

**Changed**

- [SDK-1895] Add options to match HTTP requests based on HTTP method [\#48](https://github.com/auth0/auth0-angular/pull/48) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Update Readme with more badges and rewording of expectations [\#40](https://github.com/auth0/auth0-angular/pull/40) ([stevehobbsdev](https://github.com/stevehobbsdev))

**Removed**

- Remove use of regex in API example snippets [\#41](https://github.com/auth0/auth0-angular/pull/41) ([stevehobbsdev](https://github.com/stevehobbsdev))

**Fixed**

- docs: add return type to the example in the README [\#44](https://github.com/auth0/auth0-angular/pull/44) ([ahasall](https://github.com/ahasall))
- [SDK-1923] Improve readability of Calling an API section in the readme [\#42](https://github.com/auth0/auth0-angular/pull/42) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Fix publish script using the new release version [\#39](https://github.com/auth0/auth0-angular/pull/39) ([lbalmaceda](https://github.com/lbalmaceda))

## [v0.2.1](https://github.com/auth0/auth0-angular/tree/v0.2.1) (2020-08-14)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v0.2.0...v0.2.1)

**Changed**

- Make the "publish" script copy the README file [\#36](https://github.com/auth0/auth0-angular/pull/36) ([lbalmaceda](https://github.com/lbalmaceda))
- Add metadata to package [\#35](https://github.com/auth0/auth0-angular/pull/35) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v0.2.0](https://github.com/auth0/auth0-angular/tree/v0.2.0) (2020-08-14)

[Full Changelog](https://github.com/auth0/auth0-angular/compare/v0.1.0...v0.2.0)

**Added**

- Improve the release pipeline [\#31](https://github.com/auth0/auth0-angular/pull/31) ([lbalmaceda](https://github.com/lbalmaceda))
- Add task to generate docs [\#27](https://github.com/auth0/auth0-angular/pull/27) ([lbalmaceda](https://github.com/lbalmaceda))
- Improve playground with options [\#26](https://github.com/auth0/auth0-angular/pull/26) ([lbalmaceda](https://github.com/lbalmaceda))
- Add temporary early access installation notes [\#25](https://github.com/auth0/auth0-angular/pull/25) ([lbalmaceda](https://github.com/lbalmaceda))

**Removed**

- Remove Regex support from the HTTP interceptor [\#29](https://github.com/auth0/auth0-angular/pull/29) ([stevehobbsdev](https://github.com/stevehobbsdev))

## [v0.1.0](https://github.com/auth0/auth0-angular/tree/v0.1.0) (2020-07-31)

**Early Access Release**
Do not use it in a Production environment.

### Installation

In order to install this package on your application, download the `auth0-auth0-angular-0.1.0.tgz` file from the Releases section on the Github repository and run the following command:

```bash
npm install /path/to/auth0-auth0-angular-0.1.0.tgz
```

**Added**

- [SDK-1860] SDK Useragent [\#19](https://github.com/auth0/auth0-angular/pull/19) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1847, SDK-1848] Add HttpInterceptor to attach access tokens to requests [\#18](https://github.com/auth0/auth0-angular/pull/18) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1778] Add AuthGuard to protect unauthenticated users from accessing certain routes [\#16](https://github.com/auth0/auth0-angular/pull/16) ([samjulien](https://github.com/samjulien))
- [SDK-1846] Add ability to get new access tokens [\#15](https://github.com/auth0/auth0-angular/pull/15) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Add playground app [\#14](https://github.com/auth0/auth0-angular/pull/14) ([lbalmaceda](https://github.com/lbalmaceda))
- Enable access to isLoading `true` state [\#13](https://github.com/auth0/auth0-angular/pull/13) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Add husky pre-commit hook to run prettier [\#12](https://github.com/auth0/auth0-angular/pull/12) ([lbalmaceda](https://github.com/lbalmaceda))
- Install and configure karma-junit-reporter [\#11](https://github.com/auth0/auth0-angular/pull/11) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1776] Add logout [\#9](https://github.com/auth0/auth0-angular/pull/9) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1780] Add user\$ observable [\#8](https://github.com/auth0/auth0-angular/pull/8) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Add navigator to handle routing after login [\#7](https://github.com/auth0/auth0-angular/pull/7) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1781] Add isAuthenticated observable [\#6](https://github.com/auth0/auth0-angular/pull/6) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1815] Add silent authentication [\#5](https://github.com/auth0/auth0-angular/pull/5) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [SDK-1779] AuthService creation and login methods [\#4](https://github.com/auth0/auth0-angular/pull/4) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Setup CI and Coverage [\#3](https://github.com/auth0/auth0-angular/pull/3) ([lbalmaceda](https://github.com/lbalmaceda))
- [SDK-1783] Add ability to configure the SDK [\#2](https://github.com/auth0/auth0-angular/pull/2) ([stevehobbsdev](https://github.com/stevehobbsdev))

**Fixed**

- Fix type of the injected window service [\#23](https://github.com/auth0/auth0-angular/pull/23) ([lbalmaceda](https://github.com/lbalmaceda))
- General fixes and tweaks to prep for EA release [\#21](https://github.com/auth0/auth0-angular/pull/21) ([stevehobbsdev](https://github.com/stevehobbsdev))
- [Housekeeping] Fix TSLint issues and upgrade dependencies [\#17](https://github.com/auth0/auth0-angular/pull/17) ([stevehobbsdev](https://github.com/stevehobbsdev))
- Fix popup auth to correctly set authenticated state after login [\#10](https://github.com/auth0/auth0-angular/pull/10) ([stevehobbsdev](https://github.com/stevehobbsdev))
