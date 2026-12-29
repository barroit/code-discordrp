# General

- Don't nest function calls (including inside macros). Assign the result of the inner call to a variable before passing it to another call.
- Declare one variable per line (don't write `let a, b;`).
- Don't add `break;` at the end of the last branch of a `switch` statement.
- Don't compile any program or documentation.
- Don't stage or unstage changes in the Git index.

# JavaScript

- Use `snake_case` for identifiers.
- Use tabs for indentation.
- Use single quotes for string literals.
- Don't use semicolons at the end of statements.
- Put `{` on a new line after a function header (not `function f() {`).
- Declare variables at the beginning of their enclosing block.
- Store module state in a module-scoped `ctx` object.
- Export `<module>_<action>()` functions.
- Prefix private exports and fields with `__`.
- Use bitmask flags (`1 << 0`, `1 << 1`, ...) for module state.
- Export predicate functions for module state flags.
- Check preconditions in callers with state predicates. Don't repeat them in callees.
- Put setup in `<module>_init()`. Callers enforce initialization order.
- Return `0` on success and `-1` on failure for recoverable errors. Don't throw exceptions for them.
- Don't use classes.
- Don't use getters or setters.
- Don't attach methods to plain objects.
- Don't chain array methods (e.g., `.map().filter().reduce()`).
- Don't use reactive wrappers.

# Code Changes

Make the smallest possible change to the existing code:

- Modify only the code necessary to fulfill the request.
- Preserve the existing structure and control flow as much as possible.
- Prefer simple, direct conditions over refactoring or alternative algorithms.
- Avoid clever idioms, tricks, or workarounds when a straightforward change is sufficient.
- Don't introduce additional loops, comprehensions, data structures, or helper functions unless strictly necessary.

# Commit Messages

- Identify the primary purpose of the entire changes before committing.
- Write a commit subject only. Don't include a body.
- Follow the commit subject style used in this repository's history.
- Don't use contractions or articles in commit subjects.
- Don't join separate changes with "and" or "or" in commit subjects.
- Don't invent subject prefixes; reuse ones from git log or omit.
