export const restaurants = [
  {
    name: 'Bistro 24',
    icon: '🍕',
    rating: '4.9 ★',
    category: 'Italian',
    type: 'Italian • 4.9',
    delivery: '15–20 min',
    accent: '#ff9f43',
    description: 'Handmade pasta, creamy sauces, and crisp artisan pizzas crafted daily.',
    image: 'assets/bistro.jpg',
    banner: 'linear-gradient(135deg, rgba(255,159,67,0.42), rgba(20,31,55,0.95))',
    popularDishes: ['Truffle Pasta', 'Margherita Pizza', 'Garlic Focaccia'],
    menu: [
      { name: 'Truffle Pasta', price: 17.5, calories: '620 cal', img: 'assets/pasta.jpg', desc: 'Creamy parmesan & truffle oil' },
      { name: 'Margherita Pizza', price: 14.9, calories: '780 cal', img: 'assets/Pizza.jpg', desc: 'Fresh mozzarella, basil, and tomato' },
      { name: 'Caprese Salad', price: 9.5, calories: '340 cal', img: 'assets/Salad.jpg', desc: 'Heirloom tomato, burrata & basil' }
    ]
  },
  {
    name: 'Urban Grill',
    icon: '🍔',
    rating: '4.8 ★',
    category: 'American',
    type: 'American • 4.8',
    delivery: '12–18 min',
    accent: '#f97316',
    description: 'Stacked burgers, loaded fries, and smoky comfort classics with speedy delivery.',
    image: 'assets/urban grill.jpg',
    banner: 'linear-gradient(135deg, rgba(249,115,22,0.35), rgba(22,35,47,0.94))',
    popularDishes: ['Spicy Burger', 'Loaded Fries', 'BBQ Wings'],
    menu: [
      { name: 'Spicy Burger', price: 12.9, calories: '560 cal', img: 'assets/Spicy Burger.jpg', desc: 'Double patty with house sauce' },
      { name: 'Loaded Fries', price: 8.5, calories: '520 cal', img: 'assets/Loaded Fries.jpg', desc: 'Cheese, bacon, onions & aioli' },
      { name: 'BBQ Chicken Wrap', price: 11.2, calories: '460 cal', img: 'assets/BBQ chicken and cheese wrap.jpg', desc: 'Smoked chicken, slaw, and sweet BBQ' }
    ]
  },
  {
    name: 'Sushi Sphere',
    icon: '🍣',
    rating: '4.7 ★',
    category: 'Japanese',
    type: 'Japanese • 4.7',
    delivery: '18–25 min',
    accent: '#fb7185',
    description: 'Fresh sushi rolls and ramen bowls built around premium ingredients.',
    image: 'assets/sushi sphere.jpg',
    banner: 'linear-gradient(135deg, rgba(251,113,133,0.4), rgba(16,30,52,0.94))',
    popularDishes: ['Miso Ramen', 'Salmon Roll', 'Matcha Mochi'],
    menu: [
      { name: 'Miso Ramen', price: 14.2, calories: '490 cal', img: 'assets/Miso Ramen.jpg', desc: 'Slow simmered broth & egg' },
      { name: 'Salmon Roll', price: 13.0, calories: '330 cal', img: 'assets/Salmon Roll.jpg', desc: 'Fresh salmon and avocado' },
      { name: 'Tempura Veg Bowl', price: 10.8, calories: '410 cal', img: 'assets/Tempura Veg Bowl.jpg', desc: 'Crispy vegetables with dipping sauce' }
    ]
  }
];

export const coupons = {
  SAVE20: 0.20,
  WELCOME10: 0.10
};

export const orderHistory = [
  { restaurant: 'Bistro 24', title: 'Bistro 24 • 2 items', time: 'Today • 6:42 PM', amount: '$24.80' },
  { restaurant: 'Sushi Sphere', title: 'Sushi Sphere • 1 bowl', time: 'Yesterday • 8:10 PM', amount: '$18.20' }
];

export const userProfile = {
  name: 'Jessica Stone',
  email: 'jessica.stone@email.com',
  phone: '(415) 555-0198',
  addresses: [
    '428 Mission St, San Francisco, CA',
    '210 Market St, San Francisco, CA'
  ],
  paymentMethods: [
    'Visa •••• 2451',
    'Mastercard •••• 8423',
    'UPI •••• food@upi'
  ]
};

export const trackingStages = [
  { title: 'Order placed', desc: 'We have received your order and started processing.' },
  { title: 'Preparing food', desc: 'Kitchen is cooking your favorites with care.' },
  { title: 'Out for delivery', desc: 'A rider is on the way to your location.' },
  { title: 'Delivered', desc: 'Your order has arrived. Enjoy!' }
];
