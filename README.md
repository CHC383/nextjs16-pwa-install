This is a [Next.js](https://nextjs.org) project bootstrapped with
[`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

The project to demo Next.js v16 integration with @khmyznikov/pwa-install.

## Getting Started

### Dev mode

- Run the development server: `pnpm dev`
- Open [https://localhost:3000](https://localhost:3000)

### Prod mode

- Build the app: `pnpm build`
- Start the app: `pnpm start`
- Open [http://localhost:3000](http://localhost:3000)

## Issue

When running in dev mode, open the website would resulting the following error:

```
Runtime TypeError


currentDirective._$initialize is not a function. (In 'currentDirective._$initialize(part, parent, attributeIndex)', 'currentDirective._$initialize' is undefined)
```

Prod mode works fine.
