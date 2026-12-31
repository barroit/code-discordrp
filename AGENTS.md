=====================
Repository Constraint
=====================

General
=======

Don't compile any program or documentation.

Don't add or drop contents of new or changed files to the git index.

Coding Style
============

Follow the C coding style of git.git across all programming languages wherever
applicable.

Avoid syntactic sugar. Keep the code simple, explicit, and easy to read for an
ordinary human reader.

Check preconditions in callers. Don't repeat them in callees.

Don't nest function calls (including inside macros). Assign the result of the
inner call to a variable before passing it to another call.

Declare one variable per line (don't write ``let a, b;``).

Return 0 on success and -1 on failure for recoverable errors.

Don't add ``break;`` at the end of the last branch of a switch statement.

Use flags (1 << 0, 1 << 1, ...) to represent status.

JavaScript
----------

Use single quotes for string literals.

Don't use semicolons at the end of statements.

Store module state in a module-scoped ``<module>_ctx`` object.

Don't throw exceptions for errors.

Don't use classes, getters, or setters.

Don't chain array methods (e.g., ``.map().filter().reduce()``).

Source Changes
==============

Modify only the code necessary to fulfill the request.

Preserve the existing structure, control flow, and algorithms whenever possible.

Prefer straightforward changes. Avoid clever idioms, tricks, and unnecessary
abstractions.

Commit Messages
===============

Follow the Linux kernel commit message style.

Write only the subject line.

Omit articles.

Summarize changes under a common purpose instead of joining distinct purposes
with `and` or `or`.

Reuse existing subject prefixes. Don't introduce new ones.
