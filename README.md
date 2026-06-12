# Shopping Cart Migration from JavaScript to TypeScript

## Overview

This project is a simple shopping cart application migrated from JavaScript to TypeScript. The purpose of the migration was to improve code quality and catch errors during development instead of at runtime.

The application supports:

* Products
* Cart Items
* Discount Codes
* Payment Processing
* Generic API Responses

---

## Requirements Implemented

### 1. TypeScript Project Setup

* Created `package.json`
* Installed `typescript` and `ts-node`
* Configured `tsconfig.json`

### 2. Strict Type Checking

Enabled:

```json
"strict": true
```

This helps TypeScript detect possible errors while coding.

### 3. Core Interfaces

Created:

* Product
* CartItem
* DiscountCode

These interfaces define the structure of application data.

### 4. Function Type Annotations

Added parameter and return types to all functions.

Example:

```ts
function calculateTotal(items: CartItem[]): number
```

### 5. Payment Method Union Type

Implemented multiple payment methods using a discriminated union.

Supported methods:

* Credit Card
* PayPal

### 6. Generic Type

Created a reusable generic type:

```ts
type ApiResponse<T>
```

This can be used with different types of data without rewriting code.

### 7. Branded Types

Created:

```ts
type ProductId
type UserId
```

This improves type safety and prevents accidental misuse of IDs.

### 8. Type Safety

The project avoids:

* `any`
* unsafe type handling

### 9. Successful Compilation

The project compiles successfully using:

```bash
npx tsc --noEmit
```

---

## Bugs Found During Migration

### Missing Properties

In JavaScript, objects can be created with missing fields.

TypeScript interfaces helped ensure all required properties are present.

### Wrong Function Arguments

JavaScript allows incorrect values to be passed to functions.

TypeScript checks function parameters and prevents such mistakes.

### Payment Data Errors

Different payment methods require different fields.

Using union types helped ensure only valid data is used.

### ID Mix-ups

Product IDs and User IDs are both strings in JavaScript.

Branded types helped prevent accidental mixing of IDs.

---

## How TypeScript Helped

TypeScript helped by:

* Catching errors before running the application
* Improving code readability
* Making data structures clearer
* Preventing common runtime bugs
* Making the application easier to maintain

---

## Project Structure

```text
shopping-cart-ts/
│
├── package.json
├── tsconfig.json
├── README.md
│
└── src/
    ├── type.ts
    ├── cart.ts
    ├── payment.ts
    ├── api.ts
    └── index.ts
```

---

## Installation

```bash
npm install
```

## Compile

```bash
npx tsc --noEmit
```

## Run

```bash
npm start
```

---

## Sample Output

```text
Total: 100000
Final Amount: 90000
Processing PayPal Payment
```
