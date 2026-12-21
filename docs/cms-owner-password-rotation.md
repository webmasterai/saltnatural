# CMS Owner Password Rotation Guide

## Why Rotation Is Required
Removing the hardcoded default password fallback from code prevents future unconfigured deployments from using a known default, **but it does not change an already-saved Owner password** in `users.json`.

## Option 1: Rotate via Authenticated CMS Profile (`/admin`)
1. Sign in to `/admin` as the existing Owner.
2. Open **Users & Security** (or your profile settings).
3. Enter your **Current Password** and a strong **New Password** (minimum 8 characters), then save.
4. All previous sessions are automatically invalidated (`tokenVersion` is incremented), while your current browser session is refreshed.

## Option 2: Rotate via Server-Side CLI (Hidden Input)
Run the following command inside the production container (e.g., Coolify Terminal) where `CMS_DATA_DIR` (default `./data`) is mounted:

```bash
node scripts/rotate-owner-password.mjs
```

- Prompts privately for the new password and confirmation without echoing characters.
- Hashes the password using `crypto.scryptSync` with a random 16-byte salt.
- Increments `tokenVersion` on the Owner record so all existing session cookies are immediately invalidated.
- Preserves all other CMS users, products, pages, enquiries, and uploads.

## First-Time Setup (New Deployments)
If `users.json` does not exist yet, set both `CMS_ADMIN_EMAIL` and `CMS_ADMIN_PASSWORD` (minimum 8 characters) in your environment variables before starting the app. Without explicit credentials, no default Owner is created.
