# Ecodeals - Sustainable Marketplace

A comprehensive second-hand marketplace web application focused on sustainable shopping and reducing waste.

## Features

- **User Authentication**: Secure login/signup with password validation
- **Product Management**: Complete CRUD functionality for products
- **Shopping Cart**: Add, remove, and manage items
- **Wishlist**: Save favorite items for later
- **Checkout Process**: Complete order processing with Indian Rupee pricing
- **User Dashboard**: Profile management and order history
- **Search & Filter**: Find products by category and keywords
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Bootstrap 5.1.3
- **Backend**: PHP (API endpoints)
- **Database**: MySQL
- **Storage**: localStorage for session management

## Product Categories

- 📱 Electronics (10 items)
- 👕 Clothing (10 items) 
- 📚 Books (10 items)
- 🪑 Furniture (10 items)
- ⚽ Sports (5 items)
- 💄 Beauty (3 items)
- 🏠 Home & Garden (2 items)
- 🧸 Toys (2 items)

**Total: 52 products across 8 categories**

## Getting Started

1. Clone the repository
2. Set up a local web server (XAMPP, WAMP, etc.)
3. Place files in your web server directory
4. Import the database schema from `backend/setup.sql`
5. Configure database connection in `backend/config.php`
6. Access the application at `http://localhost/path-to-project/frontend/index.html`

## Test Accounts

- **Demo User**: `demo_user` / `Demo123!`
- **Test User**: `test_user` / `Test123!`
- **Admin User**: `admin_user` / `Admin123!`

## File Structure

```
ecofinds/
├── frontend/
│   ├── index.html          # Main application file
│   ├── app.js             # Core JavaScript functionality
│   └── test-functionality.html
├── backend/
│   ├── api.php            # REST API endpoints
│   ├── config.php         # Database configuration
│   └── setup.sql          # Database schema
└── README.md
```

## API Endpoints

- `POST /api.php?action=register` - User registration
- `POST /api.php?action=login` - User login
- `GET /api.php?action=products` - Get all products
- `POST /api.php?action=add_product` - Add new product
- `POST /api.php?action=add_to_cart` - Add item to cart
- `POST /api.php?action=place_order` - Process order

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please open an issue in the repository.