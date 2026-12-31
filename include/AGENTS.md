==============
Header Comment
==============

kernel-doc
==========

Do not claim unverified behavior or constraints; stop and ask if intent or
behavior is unclear.

Limit the body to preconditions, invariants, call-ordering or lifetime
constraints, and failure or invalidation conditions. Skip control flow, internal
steps, and what a call does not do; omit the body if none apply.

Assume non-null pointers by default; document NULL only when accepted. Write
"does nothing" or "no-op" when a call has zero effect. State each cross-function
ordering rule once.

Use ``macro NAME - brief`` for macros. Write imperative purpose statements for
function and macro briefs (not steps), and noun phrases for type briefs.

Use @arg for every parameter and "Return:" for every non-void function return
value. Add "Return:" on expression-like macros only when non-obvious, and
"Context:" only when locking, sleep, or thread-safety applies.

Use @arg, %CONST, &struct name, and func() for inline references.
