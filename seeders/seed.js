require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Item = require('../models/Item');
const Order = require('../models/Order');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected for seeding...');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const seedDatabase = async () => {
    try {
        // Clear existing data
        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Item.deleteMany({});
        await Order.deleteMany({});

        // Create admin users
        console.log('Creating admin users...');
        const adminPassword = await bcrypt.hash('admin123', 10);
        const admins = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: adminPassword,
                role: 'admin'
            },
            {
                name: 'Super Admin',
                email: 'superadmin@example.com',
                password: adminPassword,
                role: 'admin'
            }
        ]);

        // Create regular users
        console.log('Creating regular users...');
        const userPassword = await bcrypt.hash('user123', 10);
        const users = await User.insertMany([
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: userPassword,
                role: 'user'
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: userPassword,
                role: 'user'
            },
            {
                name: 'Bob Johnson',
                email: 'bob@example.com',
                password: userPassword,
                role: 'user'
            },
            {
                name: 'Alice Williams',
                email: 'alice@example.com',
                password: userPassword,
                role: 'user'
            },
            {
                name: 'Charlie Brown',
                email: 'charlie@example.com',
                password: userPassword,
                role: 'user'
            }
        ]);

        // Create items
        console.log('Creating items...');
        const items = await Item.create([
            // Electronics
            {
                name: 'Laptop Pro 15',
                description: 'High-performance laptop with 16GB RAM and 512GB SSD',
                price: 1299.99,
                category: 'Electronics',
                stock: 25,
                imageUrl: 'https://example.com/laptop.jpg'
            },
            {
                name: 'Wireless Mouse',
                description: 'Ergonomic wireless mouse with precision tracking',
                price: 29.99,
                category: 'Electronics',
                stock: 100,
                imageUrl: 'https://example.com/mouse.jpg'
            },
            {
                name: 'Mechanical Keyboard',
                description: 'RGB mechanical keyboard with blue switches',
                price: 89.99,
                category: 'Electronics',
                stock: 50,
                imageUrl: 'https://example.com/keyboard.jpg'
            },
            {
                name: 'USB-C Hub',
                description: '7-in-1 USB-C hub with HDMI and card reader',
                price: 49.99,
                category: 'Electronics',
                stock: 75,
                imageUrl: 'https://example.com/hub.jpg'
            },
            {
                name: 'Wireless Headphones',
                description: 'Noise-cancelling wireless headphones',
                price: 199.99,
                category: 'Electronics',
                stock: 40,
                imageUrl: 'https://example.com/headphones.jpg'
            },
            // Clothing
            {
                name: 'Cotton T-Shirt',
                description: 'Comfortable 100% cotton t-shirt',
                price: 19.99,
                category: 'Clothing',
                stock: 200,
                imageUrl: 'https://example.com/tshirt.jpg'
            },
            {
                name: 'Denim Jeans',
                description: 'Classic fit denim jeans',
                price: 59.99,
                category: 'Clothing',
                stock: 150,
                imageUrl: 'https://example.com/jeans.jpg'
            },
            {
                name: 'Hoodie',
                description: 'Warm fleece hoodie with front pocket',
                price: 44.99,
                category: 'Clothing',
                stock: 80,
                imageUrl: 'https://example.com/hoodie.jpg'
            },
            {
                name: 'Running Shoes',
                description: 'Lightweight running shoes with cushioned sole',
                price: 79.99,
                category: 'Clothing',
                stock: 60,
                imageUrl: 'https://example.com/shoes.jpg'
            },
            // Books
            {
                name: 'JavaScript: The Good Parts',
                description: 'Essential guide to JavaScript programming',
                price: 24.99,
                category: 'Books',
                stock: 30,
                imageUrl: 'https://example.com/js-book.jpg'
            },
            {
                name: 'Clean Code',
                description: 'A handbook of agile software craftsmanship',
                price: 34.99,
                category: 'Books',
                stock: 45,
                imageUrl: 'https://example.com/clean-code.jpg'
            },
            {
                name: 'Design Patterns',
                description: 'Elements of reusable object-oriented software',
                price: 39.99,
                category: 'Books',
                stock: 25,
                imageUrl: 'https://example.com/design-patterns.jpg'
            },
            // Home & Garden
            {
                name: 'Coffee Maker',
                description: 'Programmable coffee maker with thermal carafe',
                price: 89.99,
                category: 'Home & Garden',
                stock: 35,
                imageUrl: 'https://example.com/coffee-maker.jpg'
            },
            {
                name: 'Desk Lamp',
                description: 'LED desk lamp with adjustable brightness',
                price: 34.99,
                category: 'Home & Garden',
                stock: 55,
                imageUrl: 'https://example.com/lamp.jpg'
            },
            {
                name: 'Plant Pot Set',
                description: 'Set of 3 ceramic plant pots',
                price: 24.99,
                category: 'Home & Garden',
                stock: 70,
                imageUrl: 'https://example.com/pots.jpg'
            },
            // Sports
            {
                name: 'Yoga Mat',
                description: 'Non-slip yoga mat with carrying strap',
                price: 29.99,
                category: 'Sports',
                stock: 90,
                imageUrl: 'https://example.com/yoga-mat.jpg'
            },
            {
                name: 'Dumbbell Set',
                description: 'Adjustable dumbbell set 5-25 lbs',
                price: 149.99,
                category: 'Sports',
                stock: 20,
                imageUrl: 'https://example.com/dumbbells.jpg'
            },
            {
                name: 'Water Bottle',
                description: 'Insulated stainless steel water bottle 32oz',
                price: 24.99,
                category: 'Sports',
                stock: 120,
                imageUrl: 'https://example.com/bottle.jpg'
            },
            {
                name: 'Resistance Bands',
                description: 'Set of 5 resistance bands with different strengths',
                price: 19.99,
                category: 'Sports',
                stock: 85,
                imageUrl: 'https://example.com/bands.jpg'
            },
            {
                name: 'Jump Rope',
                description: 'Speed jump rope with counter',
                price: 14.99,
                category: 'Sports',
                stock: 100,
                imageUrl: 'https://example.com/jump-rope.jpg'
            }
        ]);

        console.log('Creating orders...');

        // Helper function to get random items
        const getRandomItems = (count) => {
            const shuffled = [...items].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
        };

        // Helper function to get random date in the last 30 days
        const getRandomDate = (daysAgo) => {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
            return date;
        };

        const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        const orders = [];

        // Create orders for each user
        for (const user of users) {
            const orderCount = Math.floor(Math.random() * 4) + 1; // 1-4 orders per user

            for (let i = 0; i < orderCount; i++) {
                const orderItems = getRandomItems(Math.floor(Math.random() * 3) + 1); // 1-3 items per order
                const items = orderItems.map(item => ({
                    item: item._id,
                    quantity: Math.floor(Math.random() * 3) + 1,
                    price: item.price
                }));

                const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

                const order = {
                    user: user._id,
                    items,
                    totalAmount,
                    status: statuses[Math.floor(Math.random() * statuses.length)],
                    shippingAddress: {
                        street: `${Math.floor(Math.random() * 9999) + 1} Main St`,
                        city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)],
                        state: ['NY', 'CA', 'IL', 'TX', 'AZ'][Math.floor(Math.random() * 5)],
                        zipCode: String(Math.floor(Math.random() * 90000) + 10000)
                    },
                    createdAt: getRandomDate(30)
                };

                orders.push(order);
            }
        }

        await Order.create(orders);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - Admins: ${admins.length}`);
        console.log(`   - Users: ${users.length}`);
        console.log(`   - Items: ${items.length}`);
        console.log(`   - Orders: ${orders.length}`);
        console.log('\n🔐 Login Credentials:');
        console.log('   Admin:');
        console.log('     Email: admin@example.com');
        console.log('     Password: admin123');
        console.log('   User:');
        console.log('     Email: john@example.com');
        console.log('     Password: user123');
        console.log('\n');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder
connectDB().then(() => {
    seedDatabase();
});
