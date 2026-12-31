========================
Documentation Guidelines
========================

Edit existing .rst files in place. For new .rst files, propose an outline first
and wait for confirmation before creating the file.

Content
=======

Don't claim unverified behavior, speculate, or document theoretical cases that
don't occur.

Organize sections by mechanisms, boundaries, state, and invariants. Don't mirror
source file trees, module lists, or script directories, and don't repeat the
same topic across sections.

Include a fact only if removing it would cause misuse or hide a non-obvious
constraint. Keep concrete artifact names (entry points, headers, targets,
outputs), capability names, and non-default behavioral effects without naming
the flag or check that enables them. State what each item is for, expects, or
changes, not how it's implemented.

Exclude control flow, execution steps, source-to-English narration, and
per-symbol details (parameters, return values, single-call preconditions).
Exclude implementation mechanics, literal or paraphrased: flags, internal
checks, copy or transform steps, output syntax, and internal plumbing (scratch,
dependency, or stamp files; staleness checks).

Omit guarantees or defaults already provided by the host runtime, language,
underlying tools, or upstream specifications.

Document unprotected global or static state concurrency assumptions only when
the target runtime allows concurrent execution.

Collapse homogeneous path, file, asset, or ignore lists into one role phrase
instead of listing entries or splitting sub-categories. Describe distinct
user-facing targets, commands, or inputs individually rather than grouping them
under a summary. Enumerate members only when per-item distinctions are the
contract.

Define non-obvious state, status flag, or mode names on first use and reuse
those exact names thereafter. Use descriptive, consistent placeholder names
across the document.

Use only terms present in the codebase, existing docs, or standard Linux and Git
terminology. Don't coin labels or replace established terms with synonyms. Keep
abstract examples abstract; don't hardcode current repository values.

.. Bad (paraphrases mechanics, splits paths, drops artifact names):

	"reset" removes intermediate objects, generated headers, staged assets,
	and bundles, leaving cached metadata intact. "wipe" removes out/ and
	gen/. Processing runs tool(1) with include search and macro overrides,
	emits sibling dependency files, and loads them on later runs. The
	metadata header turns input paths into uppercased macros by replacing
	slashes with underscores.

.. Good (keeps artifact names, states role and capability, compresses lists):

	"reset" removes generated outputs while keeping cached metadata. "wipe"
	drops all generated files. Processing runs tool(1) and supports
	incremental builds. Because dependencies are emitted only after the
	first pass, out/entry declares its required headers directly. out/meta.h
	converts cached metadata into header definitions.

Scope
=====

Before creating or editing a file, inspect Documentation/index.rst and sibling
files in the same directory to establish document boundaries.

Keep references to topics owned by another .rst file high-level and link with
:doc: or :ref:. When an upstream or external specification already covers
baseline behavior, link to it and document only project-specific additions or
deviations.

Keep per-symbol API details in header kernel-doc; don't duplicate them in .rst
prose. Leave files that only include .. kernel-doc:: without surrounding prose.

For a new .rst file, don't write prose directly. Output three sections and wait
for confirmation before creating the file: the proposed outline (section
hierarchy with globally numbered one-line entries for each invariant, boundary,
or constraint), an Omitted list, and numbered open questions (Q1, Q2, ...) from
Unknowns. Apply Content rules to every outline entry, keeping the outline lean:
retain only high-level purpose, external boundaries, concrete artifact names,
and observable rules. List skipped or borderline candidate facts in Omitted as
bare short labels (no sentences, explanations, or options) and group related
low-level details under one label (such as tool flags or helper parameters).
When an omitted item alters observable behavior, add a few words in parentheses
naming the effect so a reader can spot accidental drops (such as "tool config
options (disable built-in defaults)"). Don't split one item across both sections
by putting its literal syntax in Omitted and paraphrasing its meaning in the
outline. When unsure whether a detail belongs, place a short label in Omitted
instead of bloating the outline or asking an open question.

When editing existing files, modify in place and preserve section hierarchy,
title casing, definition lists, examples, and cross-references. Change text only
where the effective contract diverged; add subsections only for new
functionality.

Treat divergence as a change in effective contract, not pedantic edge cases.
Ignore unchecked teardown returns and errors ignored by design.

Unknowns
========

Stop without modifying an existing file if you can only state what the code
does, not why a constraint exists or what breaks when violated, and neither
comments nor existing docs state it. Also stop if a contract boundary is
ambiguous (such as whether an unchecked return or teardown error is ignored by
design or an exception to a broad rule), or if rewording an existing claim for
precision would force a reader to inspect the source to know what's covered.

Report each open question with target file/section, the exact symbols or fields
involved, the ambiguity, and candidate options. Reserve open questions for
genuine behavioral or contract ambiguities, not for asking whether to include
internal flags, formatting syntax, file lists, or implementation fallbacks; put
those in Omitted instead. Wait for confirmation before creating or editing
files. If a reply leaves a question unresolved or reveals a misunderstanding of
the premise, clarify and re-confirm instead of assuming an option or editing
files.

For existing files, edit directly if no trigger applies. For new files, include
open questions in the outline proposal.

Style
=====

Write prose in a plain, dry, declarative style like Linux Documentation/kbuild/.
Avoid imperative instructions, rhetorical emphasis, filler, and defensive
padding.

Keep sentences self-contained without requiring the reader to open the source;
don't achieve this by listing internal members or code steps. State practical
rules directly without hedging or opaque qualifiers (write "All ...", not
"Checked ...").

Keep sentences short and scannable; don't stack qualifiers before a noun or pack
multiple conditions into one clause. Split dense phrasing across separate
sentences.

Keep adjacent sentences logically continuous; each sentence must follow from,
contrast with, or refine the preceding one. Don't stitch unrelated facts
together or mirror source order as prose.

Start a new paragraph when the focus shifts (for example, from normal behavior
to an exception, configuration option, or separate step) instead of packing
unrelated rules into one paragraph.

State each fact once. Don't restate derived conclusions, including transitive
chains (A -> B and B -> C implying A -> C), inverse cases implied by an "only
when" condition, causal summaries, or closing recaps. Don't restate a term,
heading, or preceding sentence.

Use parallel grammar across sibling list and definition-list entries. End
lead-in sentences for lists and code blocks with a colon.

Use a definition list when defining two or more named items instead of packing
their definitions inline into prose after a colon.

Use manpage notation (gmake(1)) only for commands that have a manual page (such
as standard system, GNU, or Git tools); write other command names in plain text.
Never wrap command names in literal markup.

Use uppercase for macro, environment, and Makefile placeholders (NAME=y), and
lowercase for mathematical or descriptive ones (major * 1000 + minor).

Hard-wrap prose at 80 columns; break lines only when exceeding 80 columns,
except indivisible URLs. Always use contractions (e.g., don't, that's, isn't).

RST Formatting
==============

These formatting rules apply only to content that already passed Content and
Scope. Don't add flags, literals, paths, or templates just to satisfy a
formatting rule.

Default to plain text for all prose and all definition-list terms (even
flags/targets), including paths, extensions (.o), tool names,
variables/expansions/operators (obj-y, $(obj-y), :=, +=, CONFIG_FOO), standalone
placeholders (<PATH>), code symbols (func(), struct foo), manpages (gmake(1)),
and numbers. Never use ``literal`` for emphasis.

Write function and callback names with trailing parentheses (func()) in prose.

Backslash-escape globs in plain text (\*.c); never wrap globs in ``literal`` or
escape inside ``literal``.

Use "double quotes" (never single quotes or ``literal``) for single-letter
config values ("y", "n"), replacement literals (replace "/" with "_"),
standalone CLI assignments ("O=..."), standalone build targets ("build/cred",
"clean"), and DSL keywords on first mention ("source", plain text thereafter).

Use ``literal`` ONLY for command invocations and flags (``make bootstrap``,
``-include``, ``-MMD -MP``), identifier/macro templates containing placeholders
(``CLI_CMD_<PATH>_TABLE(v)``), and expressions (``major * 1000 + minor``).

No **bold** in prose; avoid gratuitous .. note::, .. tip::, or .. important::.

Preserve tab indentation in definition lists and code blocks; match heading
underlines (= over/under title, = chapter, - section, ~ subsection).

.. Bad (markup only):

	``tool`` reads ``*.c``, checks ``FLAG`` for ``y``, and builds ``all``.
	Use ``source`` and ``O=dir`` with ``<NAME>``, ``-f``, and
	``SYM_<NAME>``.

.. Good (markup only):

	tool reads \*.c, checks FLAG for "y", and builds "all". Use "source" and
	"O=dir" with <NAME>, ``-f``, and ``SYM_<NAME>``.
