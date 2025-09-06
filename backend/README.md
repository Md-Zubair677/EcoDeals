# EcoFinds Database Setup

## Setup Instructions:

1. **Start XAMPP/WAMP/MAMP**
   - Start Apache and MySQL services

2. **Create Database**
   - Open phpMyAdmin: http://localhost/phpmyadmin
   - Import the `setup.sql` file or run the SQL commands

3. **Access Your Application**
   - Frontend: http://localhost/testproject/hac/ecofinds/frontend/
   - API Endpoint: http://localhost/testproject/hac/ecofinds/backend/api.php

## API Endpoints:

### GET Requests:
- `GET /api.php/products` - Get all products
- `GET /api.php/cart?username=demo_user` - Get user cart
- `GET /api.php/wishlist?username=demo_user` - Get user wishlist

### POST Requests:
- `POST /api.php/register` - Register new user
- `POST /api.php/login` - User login
- `POST /api.php/add-product` - Add new product
- `POST /api.php/add-to-cart` - Add item to cart
- `POST /api.php/add-to-wishlist` - Add item to wishlist
- `POST /api.php/place-order` - Place order

## Database Tables:
- `users` - User accounts
- `products` - Product listings
- `cart` - Shopping cart items
- `wishlist` - Wishlist items
- `orders` - Order records
- `order_items` - Order item details

## Default Login:
- Username: demo_user
- Password: Demo123!