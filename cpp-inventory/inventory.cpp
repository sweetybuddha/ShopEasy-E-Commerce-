#include <cctype>
#include <cmath>
#include <cstddef>
#include <iomanip>
#include <iostream>
#include <limits>
#include <string>
#include <vector>

#ifdef _WIN32
#ifndef NOMINMAX
#define NOMINMAX
#endif
#ifndef WIN32_LEAN_AND_MEAN
#define WIN32_LEAN_AND_MEAN
#endif
#include <windows.h>
#ifndef ENABLE_VIRTUAL_TERMINAL_PROCESSING
#define ENABLE_VIRTUAL_TERMINAL_PROCESSING 0x0004
#endif
#endif

constexpr const char* kColorGreen = "\033[32m";
constexpr const char* kColorRed = "\033[31m";
constexpr const char* kColorReset = "\033[0m";

constexpr int kIdColWidth = 6;
constexpr int kNameColWidth = 24;
constexpr int kPriceColWidth = 11;
constexpr int kQtyColWidth = 9;
constexpr int kTotalColWidth = 14;
constexpr int kTableWidth =
    kIdColWidth + kNameColWidth + kPriceColWidth + kQtyColWidth + kTotalColWidth;

bool gAnsiColorsEnabled = false;

// Enables ANSI virtual terminal processing on Windows; returns false if
// unsupported so the program continues safely without colour escape codes.
bool enableAnsiColors() {
#ifdef _WIN32
    const HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
    if (hOut == INVALID_HANDLE_VALUE || hOut == nullptr) {
        return false;
    }
    DWORD mode = 0;
    if (!GetConsoleMode(hOut, &mode)) {
        return false;
    }
    if ((mode & ENABLE_VIRTUAL_TERMINAL_PROCESSING) != 0) {
        return true;
    }
    return SetConsoleMode(hOut, mode | ENABLE_VIRTUAL_TERMINAL_PROCESSING) != 0;
#else
    return true;
#endif
}

const char* colorOrEmpty(const char* colorCode) {
    return gAnsiColorsEnabled ? colorCode : "";
}

void printSuccess(const std::string& message) {
    std::cout << colorOrEmpty(kColorGreen) << message
              << colorOrEmpty(kColorReset) << '\n';
}

void printError(const std::string& message) {
    std::cout << colorOrEmpty(kColorRed) << message
              << colorOrEmpty(kColorReset) << '\n';
}

struct Product {
    int id;
    std::string name;
    double price;
    int quantity;
};

void displayMenu() {
    std::cout << "\n============================================================\n"
              << "                INVENTORY MANAGEMENT SYSTEM\n"
              << "============================================================\n"
              << colorOrEmpty(kColorGreen)
              << "=== ShopEasy Inventory Menu ==="
              << colorOrEmpty(kColorReset) << '\n'
              << "1) Add product\n"
              << "2) Display all products\n"
              << "3) Search product by ID\n"
              << "4) Update quantity\n"
              << "5) Calculate total inventory value\n"
              << "6) Low-stock report\n"
              << "7) Delete product\n"
              << "8) Exit\n";
}

// Clears failed stream state and discards the rest of the current input line.
void clearBadInput() {
    std::cin.clear();
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
}

// Consumes the remainder of the current line and reports whether any non-whitespace
// characters remained after a numeric extraction (e.g. "12abc").
bool hasTrailingNonSpace() {
    std::string trailing;
    std::getline(std::cin, trailing);
    return trailing.find_first_not_of(" \t\r") != std::string::npos;
}

int readInt(const std::string& prompt, int min) {
    int value = 0;
    while (true) {
        std::cout << prompt;
        std::cin >> value;

        if (std::cin.fail()) {
            if (std::cin.eof()) {
                return min;
            }
            clearBadInput();
            printError("Invalid input. Please enter a valid integer.");
            continue;
        }

        if (hasTrailingNonSpace()) {
            printError("Invalid input. Please enter a valid integer.");
            continue;
        }

        if (value < min) {
            std::cout << colorOrEmpty(kColorRed)
                      << "Value must be at least " << min << "."
                      << colorOrEmpty(kColorReset) << '\n';
            continue;
        }

        return value;
    }
}

double readDouble(const std::string& prompt, double min) {
    double value = 0.0;
    while (true) {
        std::cout << prompt;
        std::cin >> value;

        if (std::cin.fail()) {
            if (std::cin.eof()) {
                return min;
            }
            clearBadInput();
            printError("Invalid input. Please enter a valid number.");
            continue;
        }

        if (hasTrailingNonSpace()) {
            printError("Invalid input. Please enter a valid number.");
            continue;
        }

        if (!std::isfinite(value) || value < min) {
            std::cout << std::fixed << std::setprecision(2)
                      << colorOrEmpty(kColorRed)
                      << "Value must be at least " << min << "."
                      << colorOrEmpty(kColorReset) << '\n';
            continue;
        }

        return value;
    }
}

std::string readNonEmptyLine(const std::string& prompt) {
    std::string text;
    while (true) {
        std::cout << prompt;
        if (!std::getline(std::cin, text)) {
            return "";
        }

        const std::size_t first = text.find_first_not_of(" \t\r\n");
        if (first == std::string::npos) {
            printError("Input cannot be empty. Please try again.");
            continue;
        }

        const std::size_t last = text.find_last_not_of(" \t\r\n");
        return text.substr(first, last - first + 1);
    }
}

bool readYesNo(const std::string& prompt) {
    while (true) {
        const std::string input = readNonEmptyLine(prompt);
        if (input.empty()) {
            return false;
        }

        if (input.size() == 1) {
            const char ch = static_cast<char>(
                std::tolower(static_cast<unsigned char>(input[0]))
            );
            if (ch == 'y') {
                return true;
            }
            if (ch == 'n') {
                return false;
            }
        }

        printError("Invalid input. Please enter 'y' or 'n'.");
    }
}

int findIndexById(const std::vector<Product>& inventory, int id) {
    for (std::size_t i = 0; i < inventory.size(); ++i) {
        if (inventory[i].id == id) {
            return static_cast<int>(i);
        }
    }
    return -1;
}

void printTableHeader() {
    std::cout << "\nPRODUCT INVENTORY\n"
              << std::left
              << std::setw(kIdColWidth) << "ID"
              << std::setw(kNameColWidth) << "Name"
              << std::right
              << std::setw(kPriceColWidth) << "Price"
              << std::setw(kQtyColWidth) << "Quantity"
              << std::setw(kTotalColWidth) << "Total Value"
              << '\n';
    std::cout << std::string(static_cast<std::size_t>(kTableWidth), '-') << '\n';
}

std::string formatTableName(const std::string& name) {
    constexpr std::size_t maxDisplayWidth = static_cast<std::size_t>(kNameColWidth - 1);
    if (name.size() <= maxDisplayWidth) {
        return name;
    }
    return name.substr(0, maxDisplayWidth - 3) + "...";
}

void printProductRow(const Product& product) {
    const double lineTotal = product.price * product.quantity;
    std::cout << std::left
              << std::setw(kIdColWidth) << product.id
              << std::setw(kNameColWidth) << formatTableName(product.name)
              << std::right << std::fixed << std::setprecision(2)
              << std::setw(kPriceColWidth) << product.price
              << std::setw(kQtyColWidth) << product.quantity
              << std::setw(kTotalColWidth) << lineTotal
              << '\n';
}

void addProduct(std::vector<Product>& inventory) {
    const int id = readInt("Enter product ID: ", 1);
    if (std::cin.eof()) {
        return;
    }

    if (findIndexById(inventory, id) != -1) {
        std::cout << colorOrEmpty(kColorRed)
                  << "Error: A product with ID " << id << " already exists."
                  << colorOrEmpty(kColorReset) << '\n';
        return;
    }

    const std::string name = readNonEmptyLine("Enter product name: ");
    if (name.empty()) {
        return;
    }

    const double price = readDouble("Enter price: ", 0.0);
    if (std::cin.eof()) {
        return;
    }

    const int quantity = readInt("Enter quantity: ", 0);
    if (std::cin.eof()) {
        return;
    }

    inventory.push_back(Product{id, name, price, quantity});
    printSuccess("Product added successfully.");
}

void displayAll(const std::vector<Product>& inventory) {
    if (inventory.empty()) {
        std::cout << "Inventory is empty.\n";
        return;
    }

    printTableHeader();
    for (const Product& product : inventory) {
        printProductRow(product);
    }
}

void searchById(const std::vector<Product>& inventory) {
    const int id = readInt("Enter product ID to search: ", 1);
    if (std::cin.eof()) {
        return;
    }

    const int index = findIndexById(inventory, id);
    if (index == -1) {
        printError("Product not found.");
        return;
    }

    printTableHeader();
    printProductRow(inventory[static_cast<std::size_t>(index)]);
}

void updateQuantity(std::vector<Product>& inventory) {
    const int id = readInt("Enter product ID to update: ", 1);
    if (std::cin.eof()) {
        return;
    }

    const int index = findIndexById(inventory, id);
    if (index == -1) {
        printError("Product not found.");
        return;
    }

    const int newQuantity = readInt("Enter new quantity: ", 0);
    if (std::cin.eof()) {
        return;
    }

    inventory[static_cast<std::size_t>(index)].quantity = newQuantity;
    printSuccess("Quantity updated successfully.");
}

double totalValue(const std::vector<Product>& inventory) {
    double total = 0.0;
    for (const Product& product : inventory) {
        total += product.price * product.quantity;
    }
    return total;
}

void showLowStock(const std::vector<Product>& products) {
    const int threshold = readInt("Enter low-stock threshold: ", 0);
    if (std::cin.eof()) {
        return;
    }

    bool printedHeader = false;
    for (const Product& product : products) {
        if (product.quantity < threshold) {
            if (!printedHeader) {
                printTableHeader();
                printedHeader = true;
            }
            printProductRow(product);
        }
    }

    if (!printedHeader) {
        std::cout << "No low-stock items.\n";
    }
}

void deleteProduct(std::vector<Product>& products) {
    const int id = readInt("Enter product ID to delete: ", 1);
    if (std::cin.eof()) {
        return;
    }

    const int index = findIndexById(products, id);
    if (index == -1) {
        printError("Product not found.");
        return;
    }

    const Product& target = products[static_cast<std::size_t>(index)];
    const std::string prompt =
        "Delete \"" + target.name + "\" (ID " + std::to_string(target.id) + ")? (y/n): ";

    if (!readYesNo(prompt)) {
        if (!std::cin.eof()) {
            std::cout << "Deletion cancelled.\n";
        }
        return;
    }

    products.erase(products.begin() + static_cast<std::ptrdiff_t>(index));
    printSuccess("Product deleted successfully.");
}

int main() {
    gAnsiColorsEnabled = enableAnsiColors();
    std::vector<Product> inventory;
    bool running = true;

    while (running && !std::cin.eof()) {
        displayMenu();
        const int choice = readInt("Select an option (1-8): ", std::numeric_limits<int>::min());

        if (std::cin.eof()) {
            break;
        }

        switch (choice) {
            case 1:
                addProduct(inventory);
                break;
            case 2:
                displayAll(inventory);
                break;
            case 3:
                searchById(inventory);
                break;
            case 4:
                updateQuantity(inventory);
                break;
            case 5:
                std::cout << std::fixed << std::setprecision(2)
                          << "Total inventory value: " << totalValue(inventory) << '\n';
                break;
            case 6:
                showLowStock(inventory);
                break;
            case 7:
                deleteProduct(inventory);
                break;
            case 8:
                std::cout << "Exiting inventory manager. Goodbye!\n";
                running = false;
                break;
            default:
                printError("Invalid menu choice. Please select an option between 1 and 8.");
                break;
        }
    }

    return 0;
}
