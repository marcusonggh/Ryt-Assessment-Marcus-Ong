# Swag Labs & JSONPlaceholder Test Automation

Playwright + TypeScript test suite covering:
- UI automation for [Swag Labs](https://www.saucedemo.com/) (login, cart, checkout)
- API automation for [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (`/posts` CRUD)

## Project Structure

```
tests/
├── ui/
│   ├── pages/                  # Page Object Model classes
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── HappyFlow.spec.ts       # end-to-end purchase flow
│   ├── NegativeLogin.spec.ts   # login validation cases
│   └── NegativeCheckout.spec.ts
├── api/
│   └── posts.spec.ts           # CRUD lifecycle against /posts
└── data/
    └── testData.ts             # shared credentials, product ids, expected error text
```

## Prerequisites
- Node.js 18+
- npm

## Setup
```bash
npm install
npx playwright install
```

## Running tests
```bash
npm test            # run everything (UI on chromium/firefox/webkit + API)
npm run test:ui     # UI tests only
npm run test:api    # API tests only
```

## Viewing the HTML report
```bash
npm run report
```

## Test Results

### Console output
![Console output showing all tests passed](Console-output.png)

### HTML test report
![Playwright HTML report](HTML-report.png)
