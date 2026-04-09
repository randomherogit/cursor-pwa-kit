# PWA Kit Onboarding Quickstart

This is the short version for getting this storefront running with the existing sandbox setup.

## 1) Prerequisites You Need

- Access to the B2C sandbox and Business Manager
- A SLAS client for the same sandbox tenant
- Node + npm installed

Sandbox values used by this app:

- `instanceUrl`: `https://zzrd-042.dx.commercecloud.salesforce.com`
- `organizationId`: `f_ecom_zzrd_042`
- `shortCode`: `kv7kzm78`
- `siteId`: `TestSite`
- `clientId`: `b7289d7b-236e-46ca-912c-2aee6b36ccda`
- `isSlasPrivate`: `false`

## 2) Project Structure

The storefront app lives in:

- `pwa-kit-app/`

Main config files:

- `config/default.js`
- `config/sites.js`

## 3) Start Local Dev

From project root:

```bash
cd pwa-kit-app
ulimit -n 65536
npm start
```

Then open:

- `http://localhost:3000`

## 4) Common Issues

### Port 3000 already in use

```bash
lsof -nP -iTCP:3000 -sTCP:LISTEN
kill <PID>
```

### `EMFILE: too many open files`

Run before start:

```bash
ulimit -n 65536
```

### Search/category API errors (400/500)

Usually sandbox configuration/data, not app bootstrap:

- Ensure site default locale and currency match storefront requests.
- Confirm catalog is assigned to `TestSite`.
- Rebuild Product and Suggestion indexes.
- Verify searchable products/categories exist and are online.

## 5) Local Changes from Generated Template

These edits were made after generation:

- `app/utils/utils.js`
  - `capitalize()` now safely handles non-string input and returns `''`.
- `app/utils/utils.test.js`
  - Added test for `capitalize(undefined)`.

Purpose:

- Prevent UI crash when search suggestion payload contains missing/undefined fields.
