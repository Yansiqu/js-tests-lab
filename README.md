# js-tests-lab

![CI](https://github.com/Yansiqu/js-tests-lab/actions/workflows/ci.yml/badge.svg)

JavaScript project focused on **unit testing with Jest**, built around real-world business rules.

This project demonstrates how to create clean, testable code and validate common application logic using automated tests.

---

## Features

The project includes unit tests for several business logic scenarios:

- CPF validation
- Email validation
- Shipping cost calculation
- Discount rules (coupon + volume)

---

## Tech Stack

- Node.js
- JavaScript
- Jest
- GitHub Actions (CI)

---

## Project Structure

```
js-tests-lab
│
├── src
│   ├── domain
│   │   ├── cpf.js
│   │   ├── email.js
│   │   ├── shipping.js
│   │   └── discount.js
│   │
│   └── index.js
│
├── tests
│   ├── cpf.test.js
│   ├── email.test.js
│   ├── shipping.test.js
│   └── discount.test.js
│
├── .github
│   └── workflows
│       └── ci.yml
│
├── package.json
├── jest.config.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Yansiqu/js-tests-lab.git
```

Navigate to the project folder:

```bash
cd js-tests-lab
```

Install dependencies:

```bash
npm install
```

---

## Running the Tests

Run all tests using:

```bash
npm test
```

Example output:

```
PASS tests/cpf.test.js
PASS tests/email.test.js
PASS tests/shipping.test.js
PASS tests/discount.test.js

Test Suites: 4 passed
Tests: 6 passed
```

---

## Continuous Integration

This project uses **GitHub Actions** to automatically run tests on every push and pull request.

The CI badge at the top of the README indicates whether the build is passing.

---

## Purpose of the Project

This project was created to demonstrate:

- Writing **clean JavaScript code**
- Implementing **unit tests with Jest**
- Structuring projects following good development practices
- Using **GitHub Actions for CI/CD**

---

## Author

Yan Rodrigues  
Software developer focused on backend development.

GitHub:  
https://github.com/Yansiqu