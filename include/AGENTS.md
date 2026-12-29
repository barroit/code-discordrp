# Header Doc Comments

- Document only what the implementation actually does and enforces in practice. Never speculate about hypothetical callers, unverified constraints, or theoretical cases; stop and ask if intent or behavior isn't clear from the code.
- Use `/** ... */` doc comments; separate blocks from preceding declarations with a blank line.
- Use standard headers: `func() - brief` for functions, `macro NAME - brief` for macros, `struct|union|enum|typedef name - brief` for types, and `DOC: title` for overview blocks.
- Use imperative verb phrases for function and macro brief lines (`Mark a function...`), noun phrases for types (`Exit routine type.`), and declarative prose for the body.
- Use doc-comment inline markup, not RST literals: `@arg` for parameters, `%CONST` for constants, `&struct name` for types, `func()` for functions.
- Document every parameter with `@name:`, every non-void function return value with `Return:`, and expression-like macros with `Return:` only when the evaluated result isn't obvious from the brief line. Add `Context:` only when locking, sleep, or thread-safety constraints actually apply.
- Omit the detailed body when the brief line and `@arg:`/`Return:` already cover the behavior; never restate the brief line.
