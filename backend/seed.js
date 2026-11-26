require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { randomBytes } = require("crypto");
const User = require("./model/user");
const Product = require("./model/Product");
const Order = require("./model/order");

const products = [
    {
        name: "Everyday Wireless Headphones",
        description: "Comfortable over-ear headphones with clear sound for everyday listening.",
        price: 49.99,
        category: "Electronics"
    },
    {
        name: "Portable Bluetooth Speaker",
        description: "Compact wireless speaker for music at home or on the go.",
        price: 34.99,
        category: "Electronics"
    },
    {
        name: "Insulated Stainless Steel Bottle",
        description: "Reusable bottle designed to keep drinks at the temperature you prefer.",
        price: 19.99,
        category: "Home"
    },
    {
        name: "Classic Canvas Backpack",
        description: "Lightweight everyday backpack with room for books and essentials.",
        price: 39.99,
        category: "Accessories"
    },
    {
        name: "Minimal Desk Lamp",
        description: "Simple adjustable lamp for a desk, bedside table, or reading nook.",
        price: 27.5,
        category: "Home"
    },
    {
        name: "Cotton Crew T-Shirt",
        description: "Soft cotton crew-neck T-shirt for casual everyday wear.",
        price: 16.99,
        category: "Clothing"
    },
    {
        name: "Ceramic Coffee Mug",
        description: "Durable ceramic mug for your favorite hot or cold drink.",
        price: 12.5,
        category: "Home"
    },
    {
        name: "Fast Charge USB-C Cable",
        description: "One-meter USB-C cable for charging compatible devices.",
        price: 9.99,
        category: "Electronics"
    }
];

const demoOrders = [
    {
        items: [
            { productName: "Everyday Wireless Headphones", quantity: 1 },
            { productName: "Ceramic Coffee Mug", quantity: 1 }
        ],
        paymentId: "seed-demo-payment-001",
        status: "delivered"
    },
    {
        items: [
            { productName: "Portable Bluetooth Speaker", quantity: 1 },
            { productName: "Cotton Crew T-Shirt", quantity: 1 }
        ],
        paymentId: "seed-demo-payment-002",
        status: "shipped"
    }
];

const credentials = {
    admin: {
        name: "Shopora Admin",
        email: process.env.SEED_ADMIN_EMAIL || "admin@shopora.local",
        password: process.env.SEED_ADMIN_PASSWORD || randomBytes(18).toString("base64url"),
        role: "admin"
    },
    user: {
        name: "Shopora Demo User",
        email: process.env.SEED_USER_EMAIL || "user@shopora.local",
        password: process.env.SEED_USER_PASSWORD || randomBytes(18).toString("base64url"),
        role: "user"
    }
};

async function seedDatabase() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not set. Add it to backend/.env before running the seed.");
        }

        await mongoose.connect(process.env.MONGO_URI);

        const users = await Promise.all(
            Object.values(credentials).map(async (account) => ({
                name: account.name,
                email: account.email,
                password: await bcrypt.hash(account.password, 10),
                role: account.role,
                verified: true
            }))
        );

        const existingOrders = await Order.countDocuments();
        const existingUsers = await User.countDocuments();
        const existingProducts = await Product.countDocuments();

        await Order.deleteMany({});
        await User.deleteMany({});
        await Product.deleteMany({});

        const [createdUsers, createdProducts] = await Promise.all([
            User.insertMany(users),
            Product.insertMany(products)
        ]);
        const demoUser = createdUsers.find((user) => user.role === "user");
        const productByName = new Map(createdProducts.map((product) => [product.name, product]));
        const orders = demoOrders.map((order) => {
            const orderProducts = order.items.map((item) => {
                const product = productByName.get(item.productName);
                if (!product) {
                    throw new Error(`Missing seeded product: ${item.productName}`);
                }

                return {
                    product: product._id,
                    quantity: item.quantity,
                    subtotal: product.price * item.quantity
                };
            });

            return {
                user: demoUser._id,
                products: orderProducts.map(({ product, quantity }) => ({ product, quantity })),
                totalAmount: orderProducts.reduce((total, item) => total + item.subtotal, 0),
                paymentId: order.paymentId,
                status: order.status
            };
        });
        await Order.insertMany(orders);

        console.log("Seed complete.");
        console.log(
            `Cleared ${existingUsers} users, ${existingProducts} products, and ${existingOrders} orders.`
        );
        console.log(
            `Inserted ${users.length} users, ${products.length} products, and ${orders.length} demo orders.`
        );
        console.log("Demo login credentials (passwords are generated again on each seed run):");
        console.log(`Admin: ${credentials.admin.email} / ${credentials.admin.password}`);
        console.log(`User: ${credentials.user.email} / ${credentials.user.password}`);
    } catch (error) {
        console.error("Database seeding failed:", error);
        process.exitCode = 1;
    } finally {
        try {
            await mongoose.disconnect();
        } catch (error) {
            console.error("Failed to close the database connection:", error);
            process.exitCode = 1;
        }
    }
}

seedDatabase();