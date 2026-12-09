---
"nextclaw": minor
"@nextclaw/core": patch
"@nextclaw/kernel": patch
"@nextclaw/server": patch
"@nextclaw/service": patch
"@nextclaw/ui": patch
---

Add persistent Native context compaction settings for slow model providers and longer conversations. The default summary deadline is now 300 seconds, recent raw context and automatic summary budgets scale with the configured context window, and users can choose a larger summary limit. Global and per-session additional instructions are available in the UI and through `nextclaw context-compaction settings`, including restoring defaults or session inheritance.
