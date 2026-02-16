# 🚀 E-BENTA Quick Start Guide

## ✅ Setup Complete!

Your e-benta multi-vendor e-commerce platform is ready to use!

---

## 🎯 Getting Started

### 1. Start the Development Server

Open **two terminal windows**:

**Terminal 1 - Laravel Server:**
```bash
php artisan serve
```
Server will run at: `http://localhost:8000`

**Terminal 2 - Vite Dev Server:**
```bash
npm run dev
```

### 2. Access the Application

Open your browser and visit: **http://localhost:8000**

---

## 👤 User Registration Flow

### Register as a Buyer
1. Go to `/register`
2. Fill in your details
3. Select **"Buy products"** option
4. Click **Register**
5. Verify your email (check logs if using log driver)
6. You'll be redirected to the products page

### Register as a Seller
1. Go to `/register`
2. Fill in your details
3. Select **"Sell products"** option
4. Click **Register**
5. Verify your email
6. You'll be redirected to **Create Store** page
7. Fill in store details and submit
8. Access your seller dashboard

---

## 🛍️ Buyer Workflow

### Browse Products
- Visit `/products` to see all available products
- Use the search bar to find specific items
- Click on a product to view details

### Add to Cart
1. Click on a product
2. Select quantity
3. Click **"Add to Cart"**
4. View cart at `/cart`

### Checkout
1. Go to cart (`/cart`)
2. Click **"Proceed to Checkout"**
3. You'll need to create an address first
4. Select shipping address
5. Choose payment method (use "mock" for testing)
6. Click **"Place Order"**
7. View your order confirmation

### View Orders
- Access `/orders` to see your order history
- Click on an order to view details

---

## 🏪 Seller Workflow

### Create Store Profile
1. After registering as seller, you'll be prompted to create a store
2. Fill in:
   - Store Name
   - Store Description (optional)
   - Store Logo (optional)
3. Submit to activate your store

### Add Products
1. Go to seller dashboard (`/seller/dashboard`)
2. Navigate to Products
3. Click **"Create Product"**
4. Fill in product details:
   - Category
   - Name
   - Description
   - Price
   - Stock quantity
   - Status (draft/active/inactive)
   - Upload images (up to 5)
5. Submit to create product

### Manage Products
- View all your products at `/seller/products`
- Edit product details
- Delete products you no longer sell
- Update inventory and pricing

### Manage Orders
1. Go to `/seller/orders` to see orders containing your products
2. Click on an order to view details
3. Update order status:
   - Pending → Processing → Shipped → Completed
   - Or Cancelled if needed

### View Dashboard
- `/seller/dashboard` shows:
  - Total products
  - Active products
  - Total orders
  - Total revenue
  - Recent orders

---

## 🧪 Testing the Application

### Run All Tests
```bash
php artisan test
```

### Run Specific Tests
```bash
# Authentication tests
php artisan test --filter=RegistrationTest

# Product management tests
php artisan test --filter=ProductManagementTest

# Checkout flow tests
php artisan test --filter=CheckoutTest
```

### Test Coverage
```bash
php artisan test --coverage
```

---

## 📊 Database Seeding

The database has been seeded with **8 product categories**:
- Electronics
- Fashion
- Home & Garden
- Sports & Outdoors
- Books
- Toys & Games
- Health & Beauty
- Automotive

### Reseed Database
```bash
php artisan migrate:fresh --seed
```

---

## 🔑 Sample Test Flow

### Complete E-Commerce Flow

1. **Register two users:**
   - User A as Buyer
   - User B as Seller

2. **As Seller (User B):**
   - Create store profile
   - Add 3-5 products with images
   - Set them as "active"

3. **As Buyer (User A):**
   - Browse products
   - Add products to cart
   - Create shipping address
   - Checkout with mock payment
   - View order confirmation

4. **As Seller (User B):**
   - Check dashboard for new order
   - View order details
   - Update status to "Processing"
   - Update to "Shipped"
   - Update to "Completed"

---

## 🔧 Configuration

### Email Verification
Currently using `log` driver. Check `storage/logs/laravel.log` for verification links.

To use real email:
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
```

### Payment Methods
Currently using **mock** payment for testing.

To enable real payments:
1. Get API keys from Stripe/PayPal
2. Update `.env`:
   ```env
   STRIPE_KEY=your_stripe_key
   STRIPE_SECRET=your_stripe_secret
   ```
3. Implement payment logic in `app/Services/PaymentService.php`

---

## 📁 Important Directories

### Backend
- `app/Models/` - Database models
- `app/Services/` - Business logic
- `app/Http/Controllers/` - Request handlers
- `app/Policies/` - Authorization rules
- `database/migrations/` - Database schema

### Frontend
- `resources/js/Pages/` - Inertia pages
- `resources/js/Components/` - Reusable components
- `resources/js/Layouts/` - Page layouts

### Tests
- `tests/Feature/` - Feature tests
- `database/factories/` - Test data factories

---

## 🐛 Troubleshooting

### Database Issues
```bash
# Reset database
php artisan migrate:fresh --seed
```

### Cache Issues
```bash
# Clear all caches
php artisan cache:clear
php artisan config:clear
php artisan view:clear
php artisan route:clear
```

### Asset Issues
```bash
# Rebuild assets
npm run build
```

### Permission Issues
```bash
# Fix storage permissions (Unix/Mac)
chmod -R 775 storage bootstrap/cache

# Windows - run as administrator
```

---

## 📚 Key Routes

### Public Routes
- `/` - Home (redirects to products)
- `/products` - Product listing
- `/products/{id}` - Product details
- `/register` - User registration
- `/login` - User login

### Buyer Routes (Authenticated)
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/orders` - Order history
- `/orders/{id}` - Order details

### Seller Routes (Authenticated)
- `/seller/dashboard` - Seller dashboard
- `/seller/store/create` - Create store
- `/seller/products` - Product management
- `/seller/orders` - Order management

---

## 🎨 Customization

### Update Branding
- Logo: Update in `resources/js/Layouts/GuestLayout.jsx`
- Colors: Modify Tailwind config (uses default indigo theme)
- App Name: Update `APP_NAME` in `.env`

### Modify Tax Rate
Edit `app/Services/OrderService.php`:
```php
$tax = $subtotal * 0.12; // Change 0.12 to your tax rate
```

### Change Shipping Fee
Edit `app/Services/OrderService.php`:
```php
$shippingFee = 100.00; // Change to your shipping fee
```

---

## 📞 Support & Documentation

### Code Documentation
All major classes include comprehensive inline documentation:
- Check method-level comments in Services
- Review Policy authorization rules
- Examine Model relationships

### Laravel Documentation
- https://laravel.com/docs/12.x

### Inertia.js Documentation
- https://inertiajs.com/

### React Documentation
- https://react.dev/

---

## ✨ Features Implemented

### ✅ Authentication & Authorization
- Email verification
- Role-based access (Buyer/Seller/Admin)
- Policy-based authorization
- Secure password hashing

### ✅ Buyer Features
- Product browsing with search
- Shopping cart management
- Multiple payment methods
- Order tracking
- Address management

### ✅ Seller Features
- Store profile management
- Product CRUD with images
- Inventory tracking
- Order fulfillment
- Sales analytics

### ✅ Business Logic
- Automatic inventory updates
- Order number generation
- Tax and shipping calculations
- Event-driven architecture
- Email notifications (ready)

### ✅ Security
- CSRF protection
- XSS prevention
- SQL injection prevention
- Input validation
- Type-safe operations

---

## 🎉 You're All Set!

The application is fully functional and ready for development/testing. Start by registering users and exploring the features!

**Happy coding!** 🚀

---

**Questions or issues?** Review the inline documentation in the codebase or check the `README_EBENTA.md` for more details.
