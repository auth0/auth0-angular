// @ts-check
/**
 * TypeDoc plugin that groups the generated API reference into named sections
 * instead of one flat alphabetical list.
 *
 * Most of the public surface is re-exported from `@auth0/auth0-spa-js`, and an
 * `@category` tag cannot be added to a symbol that is declared in another
 * package. So every top-level export is placed by rule:
 *
 * 1. An own symbol (declared in this repo) carries an `@category` tag in its
 *    JSDoc, which is kept and validated.
 * 2. A name ending in `Error` is an error class, whoever declared it.
 * 3. Any other re-export is a supporting type reached from a signature, so it
 *    goes in `Reference`. This overwrites the category TypeDoc read out of the
 *    dependency's `.d.ts`, which would otherwise strand it in a section this
 *    SDK does not list.
 *
 * An own symbol that no rule places fails the build, so a new export cannot
 * silently land in the wrong section.
 */
const { Comment, CommentTag, Converter } = require('typedoc');

/**
 * A re-export is told apart from an own symbol by whether its source resolves
 * inside `node_modules`. `ownSymbolCount` below is the backstop if this ever
 * matches nothing.
 */
const DEPENDENCY_SOURCE_MARKER = 'node_modules';

/** The practical fix named in diagnostics: put an `@category` in the source. */
const OWN_SOURCE_DIR = 'projects/auth0-angular/src/';

const SETUP = 'Getting Started';
const SERVICE = 'Service & State';
const GUARDS = 'Route Protection';
const INTERCEPTOR = 'HTTP Interceptor';
const UTILITIES = 'Utilities';
const ERRORS = 'Errors';
const REFERENCE = 'Reference';

/** Fallback if a symbol escapes every rule; validation makes it unreachable. */
const DEFAULT_CATEGORY = 'Other Types';

/**
 * Section order, following how the reference is read: set up the SDK, use the
 * service, protect routes, attach tokens to requests. `Reference` is last
 * (reached from a signature, not browsed). `*` is where any unlisted category
 * lands.
 */
const TOP_LEVEL_CATEGORY_ORDER = [
  SETUP,
  SERVICE,
  GUARDS,
  INTERCEPTOR,
  UTILITIES,
  ERRORS,
  REFERENCE,
  '*',
  DEFAULT_CATEGORY,
];

/** Allowed categories for a top-level export; anything else is a typo. */
const TOP_LEVEL_CATEGORIES = [
  SETUP,
  SERVICE,
  GUARDS,
  INTERCEPTOR,
  UTILITIES,
  ERRORS,
  REFERENCE,
];

/**
 * Member category order and allowed set for `AuthService`, the SDK's main entry
 * point. Kept separate from the top-level set so a mix-up between the two is
 * caught.
 */
const MEMBER_CATEGORY_ORDER = [
  'Auth State',
  'Authentication',
  'Tokens',
  'Sub-clients',
  'Advanced',
];

/** Classes whose members are categorized too. */
const ENTRY_CLASSES = ['AuthService'];

/**
 * @param {import('typedoc').DeclarationReflection} reflection
 * @returns {string}
 */
function sourceFile(reflection) {
  return reflection.sources?.[0]?.fileName ?? '';
}

/** @param {import('typedoc').DeclarationReflection} reflection */
function declaredHere(reflection) {
  return !sourceFile(reflection).includes(DEPENDENCY_SOURCE_MARKER);
}

/**
 * The comment carrying the tags. For a function or method the doc block
 * attaches to the signature rather than the declaration.
 *
 * @param {import('typedoc').DeclarationReflection} reflection
 */
function commentOf(reflection) {
  return reflection.comment ?? reflection.signatures?.[0]?.comment;
}

/**
 * The category written in the source, if any.
 *
 * @param {import('typedoc').DeclarationReflection} reflection
 * @returns {string | undefined}
 */
function writtenCategory(reflection) {
  const tag = commentOf(reflection)?.getTag('@category');
  return tag ? Comment.combineDisplayParts(tag.content).trim() : undefined;
}

/**
 * Stamp an `@category` tag on a reflection, replacing whatever is already
 * there.
 *
 * @param {import('typedoc').DeclarationReflection} reflection
 * @param {string} category
 */
function setCategory(reflection, category) {
  const comment = commentOf(reflection);
  const tag = new CommentTag('@category', [{ kind: 'text', text: category }]);

  if (comment) {
    comment.removeTags('@category');
    comment.blockTags.push(tag);
  } else {
    // Undocumented symbol: give it a comment so it can still be grouped.
    reflection.comment = new Comment([], [tag]);
  }
}

/**
 * Decide a symbol's category, first matching rule wins (see the file header).
 *
 * @param {import('typedoc').DeclarationReflection} reflection
 * @param {string[]} allowed Categories this reflection may be tagged with.
 * @param {string[]} problems Collects anything that should fail the build.
 * @returns {string} the category the symbol ended up in
 */
function categorize(reflection, allowed, problems) {
  const here = declaredHere(reflection);
  const written = here ? writtenCategory(reflection) : undefined;

  if (written) {
    if (!allowed.includes(written)) {
      problems.push(
        `${reflection.name} (${sourceFile(reflection)}) is tagged ` +
          `"@category ${written}", which is not a category this SDK defines ` +
          `here. Expected one of: ${allowed.join(', ')}.`
      );
    }
    return written;
  }

  if (/Error$/.test(reflection.name)) {
    setCategory(reflection, ERRORS);
    return ERRORS;
  }

  if (!here) {
    setCategory(reflection, REFERENCE);
    return REFERENCE;
  }

  problems.push(
    `${reflection.name} (${sourceFile(reflection)}) has no @category tag. ` +
      `Every symbol declared in ${OWN_SOURCE_DIR} needs one: ` +
      `${allowed.join(', ')}.`
  );
  return DEFAULT_CATEGORY;
}

/** @param {import('typedoc').Application} app */
function load(app) {
  // Priority 1000 so this runs before the built-in CategoryPlugin, which also
  // listens on RESOLVE_END and reads (then strips) `@category` tags.
  app.converter.on(
    Converter.EVENT_RESOLVE_END,
    (context) => {
      const { project } = context;
      /** @type {string[]} */
      const problems = [];
      let referenceCount = 0;
      let reExportCount = 0;
      let ownSymbolCount = 0;

      for (const child of project.children ?? []) {
        if (declaredHere(child)) ownSymbolCount++;
        if (categorize(child, TOP_LEVEL_CATEGORIES, problems) === REFERENCE) {
          referenceCount++;
          if (!declaredHere(child)) reExportCount++;
        }
      }

      // Backstop for `declaredHere`: this SDK always has own exports, so zero
      // means the discriminator broke and everything slipped into `Reference`
      // unchecked. Fail rather than ship a reference with no sections.
      if ((project.children?.length ?? 0) > 0 && ownSymbolCount === 0) {
        problems.push(
          'No top-level export was recognised as declared in this SDK. The ' +
            'test for own symbols (source path outside ' +
            `"${DEPENDENCY_SOURCE_MARKER}") is matching nothing, so category ` +
            'validation never ran. This is a plugin bug, not a docs error.'
        );
      }

      for (const name of ENTRY_CLASSES) {
        const entry = project.getChildByName(name);
        for (const member of entry?.children ?? []) {
          // Private and protected members are not documented.
          if (member.flags.isPrivate || member.flags.isProtected) continue;
          categorize(member, MEMBER_CATEGORY_ORDER, problems);
        }
      }

      for (const problem of problems) {
        app.logger.error(problem);
      }

      // One summary line: a jump here means a dependency added exports.
      app.logger.info(
        `${REFERENCE} holds ${referenceCount} symbols, ` +
          `${reExportCount} of them re-exported from dependencies.`
      );
    },
    undefined,
    1000
  );
}

/**
 * `categoryOrder` is one global setting covering both top-level and member
 * categories. The sets are disjoint, so concatenating orders each page right.
 */
const CATEGORY_ORDER = [...MEMBER_CATEGORY_ORDER, ...TOP_LEVEL_CATEGORY_ORDER];

module.exports = {
  load,
  CATEGORY_ORDER,
  DEFAULT_CATEGORY,
};
