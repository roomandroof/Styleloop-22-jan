// Products Data
const products = [
    // Women's Products
    {
        id: 'w1',
        name: 'Elegant Summer Dress',
        price: 89.99,
        category: 'women',
        image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc2OTAxMDc4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Lightweight and elegant summer dress perfect for any occasion. Made with premium breathable fabric.',
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'w2',
        name: 'Classic Maxi Dress',
        price: 119.99,
        category: 'women',
        image: 'https://images.unsplash.com/photo-1562182856-e39faab686d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGRyZXNzJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjkwMTA3ODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Timeless maxi dress with a modern twist. Perfect for both casual and formal settings.',
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'w3',
        name: 'Chic Casual Top',
        price: 45.99,
        category: 'women',
        image: 'https://images.unsplash.com/photo-1768289222309-23f768607538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGNhc3VhbCUyMG91dGZpdHxlbnwxfHx8fDE3Njg5MzI4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Versatile casual top that pairs perfectly with jeans or skirts. Comfortable all-day wear.',
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'w4',
        name: 'Designer Fashion Set',
        price: 149.99,
        category: 'women',
        image: 'https://images.unsplash.com/photo-1666446100153-1a6857b53d60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBtb2RlbHxlbnwxfHx8fDE3NjkwMTA3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Complete fashion set including top and bottom. Premium quality with trendy design.',
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 'w5',
        name: 'Boho Summer Outfit',
        price: 79.99,
        category: 'women',
        image: 'https://images.unsplash.com/photo-1516763449302-78450e5a507d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYmxvZyUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3Njg4ODg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Bohemian-inspired outfit perfect for summer adventures. Flowy and comfortable.',
        sizes: ['S', 'M', 'L', 'XL']
    },
    
    // Men's Products
    {
        id: 'm1',
        name: 'Classic Suit Jacket',
        price: 199.99,
        category: 'men',
        image: 'https://images.unsplash.com/photo-1598915850252-fb07ad1e6768?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBzdWl0JTIwamFja2V0fGVufDF8fHx8MTc2OTAxMDc4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Tailored suit jacket for the modern gentleman. Perfect fit and premium fabric.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 'm2',
        name: 'Urban Casual Wear',
        price: 69.99,
        category: 'men',
        image: 'https://images.unsplash.com/photo-1665832102556-ba212924f541?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXN1YWwlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjkwMTA3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Comfortable urban casual wear for everyday style. Breathable and durable.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 'm3',
        name: 'Trendy Fashion Collection',
        price: 139.99,
        category: 'men',
        image: 'https://images.unsplash.com/photo-1642886512785-b5fee9faad7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFuJTIwbW9kZWx8ZW58MXx8fHwxNzY5MDEwNzgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Latest trendy fashion pieces for the style-conscious man. Make a statement.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 'm4',
        name: 'Premium Dress Shirt',
        price: 89.99,
        category: 'men',
        image: 'https://images.unsplash.com/photo-1598915850252-fb07ad1e6768?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBzdWl0JTIwamFja2V0fGVufDF8fHx8MTc2OTAxMDc4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Crisp and professional dress shirt. Essential for your wardrobe.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 'm5',
        name: 'Smart Casual Outfit',
        price: 99.99,
        category: 'men',
        image: 'https://images.unsplash.com/photo-1665832102556-ba212924f541?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBjYXN1YWwlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjkwMTA3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        description: 'Perfect balance between smart and casual. Versatile for multiple occasions.',
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
];

// Blogs Data
const blogs = [
    {
        id: 'blog1',
        title: '2026 Spring Fashion Trends You Need to Know',
        excerpt: 'Discover the hottest fashion trends this spring season. From bold colors to minimalist designs, we cover everything you need to upgrade your wardrobe.',
        image: 'https://images.unsplash.com/photo-1516763449302-78450e5a507d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYmxvZyUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3Njg4ODg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'January 15, 2026'
    },
    {
        id: 'blog2',
        title: 'How to Style Your Summer Wardrobe',
        excerpt: 'Expert tips on creating versatile summer outfits. Learn how to mix and match pieces to get the most out of your wardrobe.',
        image: 'https://images.unsplash.com/photo-1602303894456-398ce544d90b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc2OTAxMDc4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'January 10, 2026'
    },
    {
        id: 'blog3',
        title: 'Sustainable Fashion: Making Eco-Friendly Choices',
        excerpt: 'Learn about sustainable fashion and how you can make more eco-friendly choices while staying stylish. Our commitment to the planet.',
        image: 'https://images.unsplash.com/photo-1666446100153-1a6857b53d60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwd29tYW4lMjBtb2RlbHxlbnwxfHx8fDE3NjkwMTA3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'January 5, 2026'
    }
];
