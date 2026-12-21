# Architecture
- Use TanStack Start with React, TypeScript and Tailwind v4; the platform requires its file-based router, while Vite provides the requested tooling.
- Keep YurakXat browser-safe models and encoding in src/lib/letters.ts, and reusable presentation in src/components/yurakxat; browser APIs run only in effects or event handlers.
- Store letters locally as versioned envelopes; password-protected pages must only persist as PBKDF2/AES-GCM ciphertext, because the product is serverless and private.
