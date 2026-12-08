# Nexora Assessment — ShopEasy & Console Inventory Manager

A two-part programming assessment containing a front-end online store (**ShopEasy**) and a C++17 console inventory management program.

## 1. Project Overview

- **ShopEasy (`ecommerce-website/`)**: A responsive demo online storefront built with plain HTML, CSS, and JavaScript. Users can browse products, search, filter by category, sort results, manage a shopping cart with stock limits and promo codes, and submit a demo contact form.
- **Inventory Manager (`cpp-inventory/`)**: A menu-driven C++17 command-line application for adding, listing, searching, updating, reporting low stock, valuing, and deleting products in memory.

## 2. Technologies Used

- **Website**: HTML5, CSS3 (CSS Variables, Flexbox, CSS Grid), Vanilla JavaScript (ES6+, `Intl.NumberFormat`, `localStorage`). No frameworks or external libraries.
- **C++ Console App**: Standard C++17 (`<iostream>`, `<iomanip>`, `<vector>`, `<string>`, `<limits>`, `<cmath>`, `<cctype>`, `<cstddef>`), compiled with `g++`. No external libraries.

## 3. Folder Structure

```text
nexora-assessment/
├── README.md
├── ecommerce-website/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── app.js
├── cpp-inventory/
│   └── inventory.cpp
└── screenshots/            # Add project screenshots here
```

## 4. How to Run the Website

1. Open `ecommerce-website/index.html` directly in any modern browser (Chrome, Edge, Firefox, or Safari).
2. *(Optional)* Serve it with a local HTTP server from the project root:
   ```bash
   python -m http.server 8000 -d ecommerce-website
   ```
   Then visit `http://localhost:8000`.

## 5. How to Compile and Run the C++ Program

Open a terminal inside `cpp-inventory/` and run the command for your operating system:

- **Windows (MinGW / MSYS2)**:
  ```powershell
  g++ -std=c++17 -Wall -Wextra inventory.cpp -o inventory.exe
  .\inventory.exe
  ```
- **macOS**:
  ```bash
  g++ -std=c++17 -Wall -Wextra inventory.cpp -o inventory
  ./inventory
  ```
- **Linux**:
  ```bash
  g++ -std=c++17 -Wall -Wextra inventory.cpp -o inventory
  ./inventory
  ```

## 6. Features Implemented

### ShopEasy Website
- [x] Semantic, accessible HTML5 layout with skip-to-content link and responsive navigation
- [x] Mobile-first layout (`360px`, `768px`, `1280px`) with 1 / 2 / 3-column product grid and desktop cart sidebar
- [x] Live case-insensitive search, dynamic category filter, and sorting (`Default`, `Price: Low to High`, `Price: High to Low`, `Name: A to Z`)
- [x] Shopping cart with add, `+` / `−` quantity controls, remove, clear cart, toast feedback, and `localStorage` persistence
- [x] Stock tracking (`Out of Stock` badge, disabled Add to Cart button, and max-quantity check)
- [x] Free-shipping threshold message (`₹1,000` limit)
- [x] Discount code support (`SAVE10` for 10% off, `WELCOME5` for 5% off) with accurate paise rounding
- [x] Demo contact form with client-side validation and thank-you message

### C++ Console Inventory Manager
- [x] Add product with duplicate ID, empty name, and negative price/quantity checks
- [x] Display all products in an aligned `<iomanip>` table
- [x] Search product by ID and update quantity
- [x] Calculate total inventory value
- [x] Low-stock report (`showLowStock`) using a user-entered threshold
- [x] Delete product (`deleteProduct`) with `y/n` confirmation
- [x] Safe input validation (`std::cin.fail()`, `clear()`, `ignore()`, and `EOF` handling)

## 7. Screenshots

Add your captured screenshots to a `screenshots/` folder using these paths:

- ![ShopEasy Storefront (Desktop)](screenshots/website-desktop.png)
- ![ShopEasy Storefront (Mobile)](screenshots/website-mobile.png)
- ![C++ Inventory Console Menu](screenshots/cpp-inventory-cli.png)

## 8. Known Limitations

- **No backend or real checkout**: The website is front-end only; there is no server, user account system, or real payment processing.
- **Browser-only persistence**: Cart items are stored locally in `localStorage` (per browser/device), and active discount codes reset on page reload.
- **Placeholder media**: Product cards use emoji icons instead of hosted product images.
- **In-memory C++ storage**: The C++ inventory does not save to a file or database; all data resets when the program exits.

## 9. Individual Contribution & AI-Tools Disclosure

> *Replace the placeholders below before submitting.*

- **Author**: `[Your Full Name]` (`[Student / Candidate ID]`)
- **My Individual Contribution**:
  - `[Describe the parts you designed, wrote, reviewed, and modified yourself]`
  - `[Describe any bugs you found and fixed during testing]`
- **AI Tools Used**:
  - `[Tool name(s) used, e.g., Antigravity / none]`
  - `[Explain honestly how AI was used—e.g., scaffolding, CSS styling, code review, or debugging]`
- **Verification**:
  - `[Confirm what you personally compiled, ran, and tested]`
