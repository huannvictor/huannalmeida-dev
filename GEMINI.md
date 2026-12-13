# Git Commit Rules

When creating Git commits on the user's behalf in this repository, always append the official `gemini-code-assist[bot]` co-author trailer to the end of the commit message (separated by a blank line from the subject/body), unless the user explicitly asks to omit it:

```text
Co-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>
```

Keep the repository's existing commit style (Conventional Commits in Portuguese) for the subject and body, and include the trailer on every commit created by the agent.
