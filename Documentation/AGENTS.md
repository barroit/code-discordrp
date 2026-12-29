# Documentation Guidelines

## Scope and Boundaries

- Assume the reader hasn't read the source. Every edited sentence must stay self-contained and unambiguous without opening the code.
- Document only what actually happens in practice: verified code paths, real runtime behavior, and actual failure modes. Never speculate, invent hypothetical scenarios, or document theoretical cases that don't occur.
- Edit existing files in place; preserve section hierarchy, title casing, definition lists, examples, and cross-references. Modify only where code has diverged, and add subsections only for new functionality.
  - Treat divergence as a change in effective contract, not pedantic edge cases. Ignore unchecked returns in teardown or errors ignored by design. Keep broad rules (like "All ...") when they match practical behavior; don't narrow them into opaque qualifiers (like "Checked ...") unless a real failure path behaves differently.
- Before editing, inspect `Documentation/index.rst` and sibling files in the same directory to establish document boundaries.
- Enforce single-source-of-truth scope:
  - Keep references to topics owned by another document high-level; reference the owning document with `:doc:` or `:ref:` for section anchors.
  - Keep per-symbol API details in `include/` header doc comments; don't duplicate parameter or return-value docs in `.rst` prose.
- Match the document's abstraction level: omit internal plumbing (guard/dispatch variables, scratch/state files) unless it forms an explicit cross-stage interface.
- Keep abstract examples as-is instead of hardcoding current repository values.
- Before editing, stop and list open questions without modifying files if any of these apply:
  - An operation's purpose, rationale, or ordering precondition isn't explicit in the code or existing docs.
  - A contract boundary is ambiguous (e.g., whether an unchecked return or teardown error is ignored by design or a real exception to a broad rule).
  - Rewording an existing claim for precision would force a reader to inspect the source to know what's covered.
- Format each open question with the target file/section, the exact ambiguity, and the options you see; wait for confirmation before editing. If none of the triggers apply, edit directly.

## Writing Style

- Write prose in a plain, dry, declarative style like Linux `Documentation/kbuild/`. Avoid imperative instructions, rhetorical emphasis, and filler.
- Explain purpose, invariants, and ordering preconditions (what must hold before an operation), not line-by-line narration of what the code calls. Omit prose that merely translates a function body into English.
- Keep sentences short and scannable: don't stack qualifiers before a noun or pack multiple conditions into one clause. Split dense phrasing across separate sentences.
- State each fact once. Don't restate derived conclusions: if the text establishes A -> B and B -> C, omit A -> C (including transitive dependencies, causal summaries, and closing recaps), and avoid restating a term, heading, or preceding sentence.
- Use parallel grammar across sibling list and definition-list entries.
- End lead-in sentences for lists and code blocks with a colon (`:`).
- Refer to external commands in manpage notation (`gmake(1)`), never literal markup.
- Use uppercase for macro, environment, and Makefile placeholders (`NAME=y`); lowercase for mathematical or descriptive ones (`major * 1000 + minor`).
- Hard-wrap prose at 80 columns; break lines only when exceeding 80 columns.
- Always use contractions (e.g., don't, that's, isn't).

```rst
.. Bad (source-to-English, redundant deduction, opaque qualifier):
start() calls init_loop() and registers the timer. init_loop() needs an open
device, so start() needs an open device. Checked sd-event(3) failures and timer
duration overflows are fatal.

.. Good (precondition, purpose, self-contained contract):
The device must be open before start() runs so the event loop binds to a live
handle. All sd-event(3) failures and timer duration overflows are fatal.
```

## RST Formatting

- Default to plain text for all prose and all definition-list terms (even flags/targets): paths, extensions (`.o`), tool names, variables/expansions/operators (`obj-y`, `$(obj-y)`, `:=`, `+=`, `CONFIG_FOO`), standalone placeholders (`<PATH>`), C symbols (`func()`, `struct foo`), manpages (`gmake(1)`), and numbers. Never use ``literal`` for emphasis.
- Backslash-escape globs in plain text (`\*.c`); never wrap globs in ``literal`` or escape inside ``literal``.
- Use `"double quotes"` (never single quotes or ``literal``) for single-letter config values (`"y"`, `"n"`), replacement literals (`replace "/" with "_"`), standalone CLI assignments (`"O=..."`), standalone build targets (`"build/cred"`, `"clean"`), and DSL keywords on first mention (`"source"`, plain text thereafter).
- Use ``literal`` ONLY for command invocations and flags (``make bootstrap``, ``-include``, ``-MMD -MP``), identifier/macro templates containing placeholders (``CLI_CMD_<PATH>_TABLE(v)``), and expressions (``major * 1000 + minor``).
- No `**bold**` in prose; avoid gratuitous `.. note::`, `.. tip::`, or `.. important::`.
- Preserve tab indentation in definition lists and code blocks; match heading underlines (`=` over/under title, `=` chapter, `-` section, `~` subsection).

```rst
.. Bad:
``Kconfig`` reads ``*.c``, checks ``CONFIG_FOO`` for ``y``, and builds target
``build/cred`` with ``/`` mapped to ``_``, where ``<PATH>`` is normalized.

.. Good:
Kconfig reads \*.c, checks CONFIG_FOO for "y", maps "/" to "_" via Kconfig
"source", and builds target "build/cred" with ``make bootstrap`` and
``-MMD -MP`` to emit ``CLI_CMD_<PATH>_TABLE(v)``, where <PATH> is normalized.
```
