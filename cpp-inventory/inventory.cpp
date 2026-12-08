#include <cctype>
#include <cmath>
#include <cstddef>
#include <iomanip>
#include <iostream>
#include <limits>
#include <string>
#include <vector>

struct Product {
    int id;
    std::string name;
    double price;
    int quantity;
};

void displayMenu() {
    std::cout << "\n=== ShopEasy Inventory Menu ===\n"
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
            std::cout << "Invalid input. Please enter a valid integer.\n";
            continue;
        }

        if (hasTrailingNonSpace()) {
            std::cout << "Invalid input. Please enter a valid integer.\n";
            continue;
        }

        if (value < min) {
            std::cout << "Value must be at least " << min << ".\n";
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
            std::cout << "Invalid input. Please enter a valid number.\n";
            continue;
        }

        if (hasTrailingNonSpace()) {
            std::cout << "Invalid input. Please enter a valid number.\n";
            continue;
        }

        if (!std::isfinite(value) || value < min) {
            std::cout << std::fixed << std::setprecision(2)
                      << "Value must be at least " << min << ".\n";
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
            std::cout << "Input cannot be empty. Please try again.\n";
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

        std::cout << "Invalid input. Please enter 'y' or 'n'.\n";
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
    std::cout << std::left
              << std::setw(8) << "ID"
              << std::setw(28) << "Name"
              << std::right
              << std::setw(12) << "Price"
              << std::setw(12) << "Quantity"
              << std::setw(14) << "Total Value"
              << '\n';
    std::cout << std::string(74, '-') << '\n';
}

std::string formatTableName(const std::string& name) {
    constexpr std::size_t maxDisplayWidth = 27;
    if (name.size() <= maxDisplayWidth) {
        return name;
    }
    return name.substr(0, maxDisplayWidth - 3) + "...";
}

void printProductRow(const Product& product) {
    const double lineTotal = product.price * product.quantity;
    std::cout << std::left
              << std::setw(8) << product.id
              << std::setw(28) << formatTableName(product.name)
              << std::right << std::fixed << std::setprecision(2)
              << std::setw(12) << product.price
              << std::setw(12) << product.quantity
              << std::setw(14) << lineTotal
              << '\n';
}

void addProduct(std::vector<Product>& inventory) {
    const int id = readInt("Enter product ID: ", 1);
    if (std::cin.eof()) {
        return;
    }

    if (findIndexById(inventory, id) != -1) {
        std::cout << "Error: A product with ID " << id << " already exists.\n";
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
    std::cout << "Product added successfully.\n";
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
        std::cout << "Product not found.\n";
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
        std::cout << "Product not found.\n";
        return;
    }

    const int newQuantity = readInt("Enter new quantity: ", 0);
    if (std::cin.eof()) {
        return;
    }

    inventory[static_cast<std::size_t>(index)].quantity = newQuantity;
    std::cout << "Quantity updated successfully.\n";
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
        std::cout << "Product not found.\n";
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
    std::cout << "Product deleted successfully.\n";
}

int main() {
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
                std::cout << "Invalid menu choice. Please select an option between 1 and 8.\n";
                break;
        }
    }

    return 0;
}
