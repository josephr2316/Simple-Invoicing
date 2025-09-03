# 🍷 Simple Invoicing System - Alterna Academy

A comprehensive, professional-grade invoicing system built with TypeScript that manages product inventory, customer billing, and sales analytics with real-time stock tracking.

## ✨ Features

### 🧾 **Advanced Invoicing System**
- **Professional Invoice Generation** with detailed product breakdowns
- **Automatic Discount Application** (15% off for duplicate products)
- **Multiple Customer Management** with independent shopping carts
- **Real-time Price Calculations** with tax and discount support
- **Professional Invoice Formatting** with emojis and clear structure

### 📦 **Inventory Management System**
- **Real-time Stock Tracking** for all products
- **Automatic Stock Updates** when products are sold
- **Low Stock Alerts** and out-of-stock notifications
- **Inventory Value Calculations** and sales revenue tracking
- **Product Performance Analytics** with top-selling products
- **Stock Movement History** with timestamps

### 🛒 **Smart Shopping Cart**
- **Stock Validation** before adding products
- **Duplicate Product Detection** for automatic discounts
- **Original Price Preservation** for accurate discount calculations
- **Cart Management** (add, remove, clear, view products)

### 📊 **Comprehensive Analytics**
- **Sales Statistics** by brand and model
- **Billing Goal Tracking** with progress indicators
- **Customer Purchase History** and invoice summaries
- **Product Performance Metrics** with revenue analysis
- **Inventory Performance Dashboard** with real-time updates

### 🏷️ **Product Management**
- **Product Categories** (Alcoholic/Non-Alcoholic)
- **Brand and Model System** for detailed product identification
- **Flexible Pricing** with support for different currencies
- **Product Type Classification** for better organization

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd simple-invoicing

# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## 🏗️ Project Structure

```
src/
├── models/
│   ├── Product.ts          # Product class with pricing and categorization
│   ├── Cart.ts             # Shopping cart with inventory integration
│   ├── Invoice.ts          # Invoice generation and management
│   ├── BillingManager.ts   # Central billing system coordination
│   └── Inventory.ts        # Inventory management and stock tracking
├── types/
│   ├── enums.ts            # Product types, brands, and models
│   └── interfaces.ts       # TypeScript interfaces and types
├── utils/                  # Utility functions
├── data/                   # Data storage and management
└── index.ts               # Main application entry point
```

## 💡 Usage Examples

### Creating Products
```typescript
import { Product, ProductType, Brand, Model } from './src/models';

const tequila = new Product(
    "Patron Silver Tequila", 
    5500, 
    ProductType.Alcoholic, 
    Brand.Patron, 
    Model.Silver
);
```

### Managing Inventory
```typescript
import { Inventory } from './src/models/Inventory';

const inventory = Inventory.getInstance();
inventory.showInventoryStatus();
inventory.showLowStockAlert();
```

### Processing Invoices
```typescript
import { Cart, Customer } from './src/models';

const cart = new Cart();
const customer = { name: "John Doe", email: "john@example.com", cart };

cart.addProduct(product);
cart.applyProductDiscount();
cart.showInvoice(customer.name);
```

## 📊 System Capabilities

### **Invoice Variety & Diversity**
- **Invoice #1:** 4 products (Patron Silver x2, Brugal XV, 7up Soda)
- **Invoice #2:** 5 products (Patron Platinum, Brugal Legend, Presidente Light, Mott Apple, Gatorade Purple)
- **Invoice #3:** 7 products (Complete variety across all categories)

### **Inventory Features**
- **8 Product Categories** with different stock levels
- **Real-time Stock Updates** during sales
- **Automatic Low Stock Alerts** (≤10 units)
- **Stock Value Calculations** and sales revenue tracking
- **Product Performance Rankings** with top 5 best sellers

### **Business Intelligence**
- **Billing Goal Tracking** ($50,000 target with progress indicators)
- **Sales Analytics** by product, brand, and category
- **Customer Purchase Patterns** and invoice history
- **Revenue Performance Metrics** with detailed breakdowns

## 🔧 Technical Features

### **TypeScript Implementation**
- **Strict Type Safety** with comprehensive interfaces
- **Modern ES2020** features and syntax
- **Modular Architecture** with clear separation of concerns
- **Singleton Pattern** for inventory management

### **Performance Optimizations**
- **Efficient Algorithms** for discount calculations (O(n) complexity)
- **Memory Management** with automatic cleanup
- **Optimized Data Structures** using Maps and Sets
- **Lazy Loading** for inventory statistics

### **Code Quality**
- **Clean Architecture** following SOLID principles
- **Comprehensive Error Handling** with validation
- **Professional Code Style** with consistent formatting
- **Extensive Documentation** and inline comments

## 📈 Business Benefits

### **For Business Owners**
- **Real-time Inventory Visibility** prevents stockouts
- **Automated Discount Management** increases sales
- **Comprehensive Sales Analytics** for business decisions
- **Professional Invoice Generation** enhances customer experience

### **For Operations**
- **Streamlined Billing Process** reduces manual work
- **Automatic Stock Updates** eliminates inventory errors
- **Performance Tracking** identifies best-selling products
- **Goal Monitoring** keeps business on track

## 🎯 Future Enhancements

### **Planned Features**
- [ ] **Web Interface** for easier management
- [ ] **Database Integration** for persistent storage
- [ ] **Email Notifications** for low stock alerts
- [ ] **Advanced Reporting** with charts and graphs
- [ ] **Multi-currency Support** for international sales
- [ ] **User Authentication** and role-based access

### **Technical Improvements**
- [ ] **Unit Testing** with Jest or Mocha
- [ ] **API Endpoints** for external integrations
- [ ] **Real-time Updates** with WebSocket support
- [ ] **Mobile App** for on-the-go management

## 🤝 Contributing

This project is part of the Alterna Academy curriculum. Contributions are welcome from students and developers interested in improving the system.

### Development Guidelines
- Follow TypeScript best practices
- Maintain code quality and readability
- Add comprehensive documentation
- Test all new features thoroughly

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 👨‍💻 Author

**Alterna Academy** - Building the next generation of developers

---

## 🎉 Project Status

**✅ COMPLETED FEATURES:**
- Complete invoicing system with professional formatting
- Real-time inventory management with stock tracking
- Advanced shopping cart with discount automation
- Comprehensive sales analytics and reporting
- Multiple customer management with varied product combinations
- Professional invoice comparison and variety analysis
- Inventory performance metrics and alerts

**🚀 READY FOR PRODUCTION USE**

---

*Built with ❤️ by Alterna Academy Students*
