# PWA Kit Setup and Customization Notes

This document captures the full setup process used for this storefront project, from Salesforce B2C sandbox prerequisites to local app configuration and troubleshooting.

## 1) Choose Project Bootstrapping Approach

For this project, we used the recommended app generator flow (not cloning the full `SalesforceCommerceCloud/pwa-kit` monorepo directly):

- Source repo reference: `https://github.com/SalesforceCommerceCloud/pwa-kit`
- Generator used: `@salesforce/pwa-kit-create-app`
- Template selected: `retail-react-app`
- Extensibility mode: `project.extend = false` (recommended default for first setup)

Why this approach:

- It gives a runnable storefront scaffold immediately.
- It prompts for and writes the Commerce API config values into app config.
- It avoids monorepo complexity when you only need a storefront app.

## 2) Salesforce B2C Sandbox Prerequisites

Before generating the app, the following data had to be available from Business Manager / Salesforce Commerce settings:

- B2C instance URL (host)
- Site ID
- Organization ID
- Short code
- SLAS client ID
- SLAS client type (public vs private)

### Values used in this project

- `instanceUrl`: `https://zzrd-042.dx.commercecloud.salesforce.com`
- `siteId`: `TestSite`
- `organizationId`: `f_ecom_zzrd_042`
- `shortCode`: `kv7kzm78`
- `clientId` (SLAS): `b7289d7b-236e-46ca-912c-2aee6b36ccda`
- `isSlasPrivate`: `false` (public SLAS client)

## 3) SLAS Setup Required

The storefront required a valid SLAS client bound to the same tenant/instance as the sandbox.

### SLAS choices made

- Client type: **public**
- Purpose: PWA storefront login/token flow
- Result: OAuth authorize/token endpoints succeeded in runtime logs

Notes:

- For a PWA storefront, public SLAS is the expected baseline.
- If private SLAS is used, client-secret handling and app config must be updated accordingly.

## 4) App Generation Inputs

The project was generated with non-interactive answers (`--stdio`) equivalent to:

- `general.presetOrTemplateId = retail-react-app`
- `project.name = cursor-pwa-kit`
- `project.extend = false`
- Commerce parameters set to the values listed above

Generated output folder:

- `pwa-kit-app/`

## 5) Post-Generation Configuration State

No `.env` file was required for base startup in this setup.

Primary generated config files populated from the setup inputs:

- `config/default.js`
- `config/sites.js`

### `config/default.js` values written

- `commerceAPI.parameters.clientId`
- `commerceAPI.parameters.organizationId`
- `commerceAPI.parameters.shortCode`
- `commerceAPI.parameters.siteId`
- `defaultSite`
- proxy hosts for API and OCAPI

### `config/sites.js` values written

- site id: `TestSite`
- locale/currency defaults aligned to generated baseline (`en-US`, `USD`)

## 6) Sandbox Data and Site Settings That Needed Adjustment

After app startup, login worked, but storefront API calls returned `400`/`500` on category/search.
These were related to sandbox/site configuration rather than app bootstrapping.

Items verified/adjusted in Business Manager:

- Locale availability for site (`en_US` enabled)
- Currency availability (`USD` added)
- Catalog assignment to `TestSite`
- Search indexes status (Product/Suggestion indexing health)

Important operational note:

- If locale/currency defaults in Business Manager do not match storefront requests, category/search endpoints can fail even when auth is valid.


## 8) Files Edited After Generation (Differences from Generated Baseline)

This section lists edits made after initial app generation because of runtime issues with sparse/incomplete sandbox suggestion payloads.

### 8.1 `app/utils/utils.js`

Change:

- Made `capitalize()` null-safe:
  - returns empty string when input is not a string.

Why:

- Search suggestion UI crashed on `toLowerCase()` when suggestion text was missing/undefined in API payload.

### 8.2 `app/utils/utils.test.js`

Change:

- Added test case verifying `capitalize(undefined)` returns `''`.

Why:

- Locks in the crash fix behavior and prevents regressions.

## 9) What Was Not Changed

- No new dependencies were added.
- No `.env` file was created for this baseline setup.
- No Managed Runtime deployment configuration was performed yet.

## 10) Recommended Next Hardening Steps

- Align Business Manager **default** locale/currency with storefront defaults (`en_US`, `USD`) if still mismatched.
- Ensure Suggestion Index is online if search suggestions are required.
- Add optional defensive filtering in search suggestion mapping for malformed entries.
- Add a short `LOCAL_DEV.md` with startup commands and troubleshooting (`port`, `ulimit`, index status checks).
