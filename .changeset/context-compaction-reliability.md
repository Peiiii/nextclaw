---
"nextclaw": patch
"@nextclaw/core": patch
"@nextclaw/kernel": patch
"@nextclaw/server": patch
"@nextclaw/client-sdk": patch
"@nextclaw/ui": patch
---

Fix usable context summaries being rejected at a fixed source-size limit. Scale source capacity with the configured context budget while preserving recovery evidence and incomplete-output protections.

Fix packaged Desktop compaction errors becoming plain-text 500 responses when separate bundled copies of an error class lose constructor identity. Preserve specific busy-session and provider-rejection errors.

Accept manual compaction from the UI without waiting for the summary HTTP request. Native sessions defer compaction until the current step finishes, preserve request status across refreshes, and prevent duplicate execution. The existing synchronous SDK method retains its completion contract.
