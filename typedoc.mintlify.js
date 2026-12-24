// TypeDoc config for the Mintlify artifact.
//
// Reuses the entry point, tsconfig and filtering from `typedoc.json` so the
// Mintlify site documents exactly the same surface as the HTML site, but emits
// only the JSON artifact that Mintlify consumes, grouped by `@category`.
//
// `out`, `readme` handling and everything else HTML-specific is left to
// `typedoc.json`. `out` is dropped deliberately: TypeDoc's CLI renders HTML
// whenever `out` is set, even alongside `--json`, so leaving it in would
// rebuild `docs/` as a side effect of building the Mintlify artifact.
const { out, visibilityFilters, ...shared } = require('./typedoc.json');
const {
  CATEGORY_ORDER,
  DEFAULT_CATEGORY,
} = require('./scripts/typedoc-plugin.js');

module.exports = {
  ...shared,
  json: './mintlify/auth0-angular.json',

  // This file is committed. Minified, a rebuild turns into a single-line diff
  // of tens of thousands of changes; pretty-printed, it diffs as just the
  // symbols that actually changed.
  pretty: true,

  // Pin the source links to `main`. Without it TypeDoc links to the current
  // commit, so every rebuild from a different HEAD rewrites every link, and the
  // links are dropped when the build does not run in a normal git clone.
  gitRevision: 'main',

  name: 'Auth0 Angular SDK',

  plugin: ['./scripts/typedoc-plugin.js'],

  // Keep the reference to the public surface. Almost the entire type surface
  // is re-exported from `@auth0/auth0-spa-js` and is part of our public API,
  // so only the TypeScript lib, Angular, RxJS and other third-party packages
  // are external.
  excludeProtected: true,
  excludeInternal: true,
  excludeExternals: true,
  externalPattern: [
    '**/node_modules/typescript/**',
    '**/node_modules/@types/**',
    '**/node_modules/@angular/**',
    '**/node_modules/rxjs/**',
    '**/node_modules/zone.js/**',
  ],

  // Group the sidebar by category rather than by TypeScript kind, so readers
  // see "Getting Started" before a wall of interfaces.
  categorizeByGroup: false,
  categoryOrder: CATEGORY_ORDER,
  defaultCategory: DEFAULT_CATEGORY,
  navigation: {
    includeCategories: true,
    includeGroups: false,
  },
  sort: ['kind', 'alphabetical'],

  compilerOptions: {
    skipLibCheck: true,
  },
};
