# hub

Root entry point at `https://urdaibayc.com` (`www.urdaibayc.com` redirects 301 to apex).

- **About me** (`/about` or card link) → `https://me.urdaibayc.com/`
- **Clients** (`/clients`) → selector for `https://coyoacan.urdaibayc.com/` and `https://migracion.urdaibayc.com/`
- Reserves `/.well-known/matrix/server` and `/.well-known/matrix/client` for when `MATRIX_HOMESERVER` is configured.

## Commands

```sh
npm install
npm test
npm run check
npm run dev
npm run deploy
```
