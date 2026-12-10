# Nexora Assessment — ShopEasy & Console Inventory Manager

A two-part programming assessment containing a front-end online store (**ShopEasy**) and a C++17 console inventory management program.

## 1. Project Overview

- **ShopEasy (`ecommerce-website/`)**: A responsive demo online storefront built with plain HTML, CSS, and JavaScript. Users can browse product cards, open a detailed product modal with image galleries and variants, search/filter/sort items, manage a wishlist and shopping cart, apply promo codes, switch themes, and submit a demo contact form.
- **Inventory Manager (`cpp-inventory/`)**: A menu-driven C++17 command-line application for adding, listing, searching, updating, reporting low stock, valuing, and deleting products in memory.

## 2. Technologies Used

- **Website**: HTML5, CSS3 (CSS Variables, Flexbox, CSS Grid), Vanilla JavaScript (ES6+, `Intl.NumberFormat`, `localStorage`, `matchMedia`). No frameworks or external libraries.
- **C++ Console App**: Standard C++17 (`<iostream>`, `<iomanip>`, `<vector>`, `<string>`, `<limits>`, `<cmath>`, `<cctype>`, `<cstddef>`), plus `<windows.h>` guarded by `#ifdef _WIN32` for ANSI console colour support. Compiled with `g++`; no external libraries.

## 3. Folder Structure

```text
nexora-assessment/
├── README.md
├── ecommerce-website/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── assets/
│       └── products/
│           ├── IMAGE-CREDITS.txt
│           └── *.jpg               # Product, detail, and colour-variant images
├── cpp-inventory/
│   └── inventory.cpp
└── screenshots/
    └── README.txt                  # Instructions for project screenshots
```

## 4. How to Run the Website

1. Open `ecommerce-website/index.html` directly in any modern browser (Chrome, Edge, Firefox, or Safari).
2. *(Optional)* Serve it with a local HTTP server from the project root:
   ```bash
   python -m http.server 8000 -d ecommerce-website
   ```
   Then visit `http://localhost:8000`.

### Usage Notes
- **Discount codes**: In the cart's *Discount code* field, enter `SAVE10` (`10%` off) or `WELCOME5` (`5%` off). Codes are case-insensitive, only one code can be active at a time, and any active discount clears automatically when the cart is emptied.
- **Free shipping**: Subtotals of `₹1,000.00` or more qualify for free shipping; lower subtotals show the remaining amount needed.

## 5. How to Compile and Run the C++ Program

Open a terminal inside `cpp-inventory/` and run the command for your operating system:

- **Windows (MinGW / MSYS2)**:
  ```powershell
  g++ -std=c++17 -Wall -Wextra inventory.cpp -o inventory.exe
  .\inventory.exe
  ```
- **macOS / Linux**:
  ```bash
  g++ -std=c++17 -Wall -Wextra inventory.cpp -o inventory
  ./inventory
  ```

### Console Menu Options
The program opens with an `"INVENTORY MANAGEMENT SYSTEM"` banner and uses ANSI escape colours (green menu heading and success messages, red errors, default colour elsewhere), enabled safely on Windows via `SetConsoleMode` (`ENABLE_VIRTUAL_TERMINAL_PROCESSING`) with a plain-text fallback if unsupported. Product tables appear under a `"PRODUCT INVENTORY"` heading in a 64-column layout (`ID`, `Name`, `Price`, `Quantity`, `Total Value`) with `"..."` truncation for long names and plain two-decimal numbers (no `₹` symbol).

1. **Add product** — Validates unique ID, non-empty name, and non-negative price/quantity.
2. **Display all products** — Prints all products in the aligned 64-column `<iomanip>` table.
3. **Search product by ID** — Finds and displays a single product, or prints `"Product not found."`.
4. **Update quantity** — Updates stock quantity for an existing product ID.
5. **Calculate total inventory value** — Sums `price * quantity` across all products.
6. **Low-stock report** — Lists products with quantity below a user-entered threshold.
7. **Delete product** — Prompts for `y/n` confirmation before removing a product by ID.
8. **Exit** — Exits the program.

## 6. Features Implemented

### ShopEasy Website
- [x] Semantic, accessible HTML5 layout with skip-to-content link and responsive mobile navigation menu (`#menu-toggle`)
- [x] Mobile-first responsive layout (`600px`, `900px`, and `1200px` breakpoints) with a 2 / 3 / 4-column product grid and sticky desktop cart sidebar (`900px`+)
- [x] Real product photos (`assets/products/*.jpg`) with lazy loading and an `onerror` fallback placeholder box
- [x] Live case-insensitive search (matching name and description) and dynamic category filter
- [x] Shopping cart with item thumbnails, add, `+` / `−` quantity controls, remove, clear cart, header badge count, toast feedback, and validated `localStorage` persistence
- [x] Demo contact form with client-side validation (name, email, message) and thank-you confirmation message

### C++ Console Inventory Manager
- [x] Add, display, search, update quantity, and calculate total inventory value
- [x] Safe input validation (`std::cin.fail()`, `clear()`, `ignore()`, trailing-input rejection, and `EOF` handling)

## 7. Extra Features

### Website Enhancements
- [x] **Product details modal**: Opens from a product card's image or title (`role="dialog"`, `aria-modal="true"`, Tab focus trap, `Escape` / backdrop / `✕` close, focus restoration), with a main image and clickable thumbnail gallery (plus overflow prev/next arrows), star rating & review count, MRP strike-through & `% off`, stock status, highlights list, optional colour selector (updating the preview image), optional size selector (disabling unavailable sizes and showing `"Please select a size"` if none is chosen), quantity `+` / `−` controls, and variant-aware cart lines (`id::color::size`).
- [x] **Wishlist**: Heart toggle (`♡`/`♥`) on each product card, header `#wishlist-count` badge, `"Show wishlist only"` filter working alongside search/category/sort, tailored empty-state messages, toast notifications, and validated `localStorage` persistence.
- [x] **Dark mode**: Header `#theme-toggle` (`🌙`/`☀️`) toggling `[data-theme="dark"]` CSS variables, defaulting to `prefers-color-scheme`, reacting to system theme changes when no choice is saved, and persisting in `localStorage`.
- [x] **Undo remove**: Removing a single cart item displays a 5-second toast with a keyboard-accessible `"Undo"` button that restores the item at its previous position and quantity (and restores an auto-cleared discount code if removing that item emptied the cart; not applied to `Clear Cart`).
- [x] **Back to top**: Appears after scrolling `400px` down, scrolls smoothly to the top (respecting `prefers-reduced-motion`), and moves focus to the skip link.
- [x] **Sort products**: Sort filtered results by `Default`, `Price: Low to High`, `Price: High to Low`, or `Name: A to Z`.
- [x] **Discount codes**: Supports `SAVE10` (`10%`) and `WELCOME5` (`5%`) with paise-accurate rounding and automatic reset when the cart becomes empty.
- [x] **Free-shipping message**: Displays the remaining amount toward `₹1,000` or `"You get free shipping!"`.
- [x] **Stock tracking & card pricing badges**: Shows star rating/review counts and MRP/`% off` on cards, `"Out of Stock"` badge, faded image, and disabled Add to Cart button on `0`-stock items, plus max-stock cap checks (`"Only X available"` / `"Only X more available"` toasts).

### C++ Enhancements
- [x] **Low-stock report**: Displays items below a user-specified stock threshold in the aligned table format.
- [x] **Delete product**: Removes an item by ID after `y/n` confirmation.
- [x] **Formatted 64-column console UI & ANSI colours**: `"INVENTORY MANAGEMENT SYSTEM"` banner, `"PRODUCT INVENTORY"` table heading, 80-column-safe table with `"..."` name truncation, plain two-decimal pricing, and green/red ANSI colours with safe Windows VT enabling and plain-text fallback.

## 8. Image Credits

All product images in `ecommerce-website/assets/products/` are original AI-generated demo studio visuals (along with derived detail and colour-variant `.jpg` files), with no copyrighted brand logos or images copied from external websites. The 10 primary product images and their generation and processing details are described in [ecommerce-website/assets/products/IMAGE-CREDITS.txt](ecommerce-website/assets/products/IMAGE-CREDITS.txt).

## 9. Screenshots

![Desktop homepage](screenshots/website-desktop.png)

![Mobile view](screenshots/website-mobile.png)

![Cart with SAVE10 discount applied](screenshots/website-cart.png)

![C++ inventory program](screenshots/cpp-inventory-cli.png)

## 10. Known Limitations

- **No backend or real checkout**: The website is front-end only; there is no server, user account system, or real payment processing (the contact form displays a demo confirmation message only).
- **Browser-only persistence**: Cart items, wishlist IDs, and theme preference are saved locally in browser `localStorage` (per browser/device), and active discount codes reset on page reload.
- **In-memory C++ storage**: `cpp-inventory/inventory.cpp` stores products in memory only; all data is lost when the program exits.

## 11. Individual Contribution & AI-Tools Disclosure

* **Author:** Monica Budha 

* **My Individual Contribution:**
  * I read the assignment and planned the project by dividing it into modules: HTML structure, CSS and responsive design, JavaScript catalogue and cart, the C++ inventory program, testing, and documentation.
  * I decided which extra features to add (discount code, free-shipping message, wishlist, product details view, dark mode, undo after Remove, out-of-stock badge, low-stock report, delete product).
  * I prepared the prompts for each module, reviewed the code that was generated, and tested each feature before moving on to the next one.
  * I chose the products, prices, and categories shown in the store.
  * I took the screenshots and recorded the demo video myself.
  * Problems I found and fixed during testing:
    * [Example: the C++ table wrapped onto a second line in a narrow terminal, so I resized the window and the columns.]
    * [Example: the hero banner showed a grey placeholder box, so I had it replaced.]
    * [Example: product cards showed text placeholders instead of pictures because the image paths were wrong.]
    * [Add any other real problem you found.]

* **AI Tools Used:**
  * **Claude:** used to understand the assignment, plan the modules, write and improve my prompts, review my C++ code for mistakes, and prepare my demo script and checklists.
  * **ChatGPT:** used only to clear small doubts (for example, [what a specific function or concept means, or how a particular error message should be understood]). I did not use it to generate the project code.


* **Verification:**
  * I compiled the C++ program with `g++ -std=c++17 -Wall -Wextra` and ran it myself, testing add, display, search, update, delete, total value, the low-stock report, and invalid inputs (duplicate ID, unknown ID, letters instead of numbers, invalid menu choice).
  * I opened the website in my browser and tested search, category filter, sort, add to cart, quantity buttons, Remove, Undo, the SAVE10 discount, Clear Cart, the wishlist, dark mode, and the mobile layout.
  * I reviewed the code and can explain how the cart logic, the product details view, and the C++ functions work.
