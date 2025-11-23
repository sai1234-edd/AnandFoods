export const restaurants = {
  'spice-palace': {
    id: 'spice-palace',
    name: 'Spice Palace',
    cuisine: 'North Indian, Chinese',
    address: '123 Main Street, North Branch, City',
    rating: 4.2,
    deliveryTime: '30-35 mins',
    costForOne: 300,
    menu: [
      { id: 1, name: 'Butter Chicken', price: 320, category: 'non-veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1071&q=80' },
      { id: 2, name: 'Paneer Butter Masala', price: 280, category: 'veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1074&q=80' },
      { id: 3, name: 'Chicken Biryani', price: 350, category: 'non-veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1188&q=80' },
      { id: 4, name: 'Veg Fried Rice', price: 180, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1025&q=80' },
      { id: 5, name: 'Gulab Jamun', price: 120, category: 'veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=687&q=80' }
    ],
    reviews: [
      { name: 'Rahul Sharma', rating: 5, comment: 'Amazing food and quick delivery!', date: '2023-07-15', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
      { name: 'Priya Patel', rating: 4, comment: 'Good quality food but a bit expensive.', date: '2023-07-10', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
      { name: 'Amit Kumar', rating: 5, comment: 'Best butter chicken in town!', date: '2023-07-05', avatar: 'https://randomuser.me/api/portraits/men/67.jpg' }
    ],
    photos: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?auto=format&fit=crop&w=1170&q=80'
    ]
  },
  'tandoori-flames': {
    id: 'tandoori-flames',
    name: 'Tandoori Flames',
    cuisine: 'Mughlai, Kebabs',
    address: '456 Oak Avenue, South Branch, City',
    rating: 4.5,
    deliveryTime: '25-30 mins',
    costForOne: 400,
    menu: [
      { id: 6, name: 'Chicken Tikka', price: 380, category: 'non-veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1035&q=80' },
      { id: 7, name: 'Paneer Tikka', price: 320, category: 'veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1035&q=80' },
      { id: 8, name: 'Butter Naan', price: 60, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1631515242806-497cb7b6c6cb?auto=format&fit=crop&w=987&q=80' },
      { id: 9, name: 'Mutton Rogan Josh', price: 450, category: 'non-veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1074&q=80' }
    ],
    reviews: [
      { name: 'Neha Singh', rating: 5, comment: 'Authentic Mughlai cuisine! Loved it.', date: '2023-07-12', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
      { name: 'Vikram Reddy', rating: 4, comment: 'Great food, will order again.', date: '2023-07-08', avatar: 'https://randomuser.me/api/portraits/men/54.jpg' }
    ],
    photos: [
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?auto=format&fit=crop&w=1170&q=80'
    ]
  },
  'coastal-bites': {
    id: 'coastal-bites',
    name: 'Coastal Bites',
    cuisine: 'Seafood, South Indian',
    address: '789 Beach Road, East Branch, City',
    rating: 4.3,
    deliveryTime: '35-40 mins',
    costForOne: 350,
    menu: [
      { id: 10, name: 'Fish Curry', price: 320, category: 'non-veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1035&q=80' },
      { id: 11, name: 'Prawn Masala', price: 380, category: 'non-veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1170&q=80' },
      { id: 12, name: 'Masala Dosa', price: 120, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1074&q=80' },
      { id: 13, name: 'Coconut Rice', price: 150, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856c?auto=format&fit=crop&w=1170&q=80' }
    ],
    reviews: [
      { name: 'Arun Nair', rating: 5, comment: 'Authentic South Indian taste!', date: '2023-07-14', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
      { name: 'Deepa Iyer', rating: 4, comment: 'Good seafood options.', date: '2023-07-09', avatar: 'https://randomuser.me/api/portraits/women/33.jpg' }
    ],
    photos: [
      'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1170&q=80'
    ]
  },
  'pizza-paradise': {
    id: 'pizza-paradise',
    name: 'Pizza Paradise',
    cuisine: 'Italian, Fast Food',
    address: '321 Park Lane, West Branch, City',
    rating: 4.1,
    deliveryTime: '20-25 mins',
    costForOne: 250,
    menu: [
      { id: 14, name: 'Margherita Pizza', price: 299, category: 'veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=1074&q=80' },
      { id: 15, name: 'Pepperoni Pizza', price: 399, category: 'non-veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1627626775846-122c4c484f2f?auto=format&fit=crop&w=1074&q=80' },
      { id: 16, name: 'Garlic Bread', price: 120, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=1170&q=80' },
      { id: 17, name: 'Chocolate Brownie', price: 180, category: 'veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1074&q=80' }
    ],
    reviews: [
      { name: 'Rohan Mehta', rating: 4, comment: 'Good pizza, fast delivery.', date: '2023-07-13', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
      { name: 'Sneha Gupta', rating: 5, comment: 'Best pizza in town!', date: '2023-07-07', avatar: 'https://randomuser.me/api/portraits/women/28.jpg' }
    ],
    photos: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1081&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1170&q=80'
    ]
  },
  'burger-kingdom': {
    id: 'burger-kingdom',
    name: 'Burger Kingdom',
    cuisine: 'Burgers, Fast Food',
    address: '654 Burger Street, Central Branch, City',
    rating: 4.0,
    deliveryTime: '25-30 mins',
    costForOne: 200,
    menu: [
      { id: 18, name: 'Classic Cheeseburger', price: 199, category: 'non-veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1098&q=80' },
      { id: 19, name: 'Veg Supreme Burger', price: 179, category: 'veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=1115&q=80' },
      { id: 20, name: 'French Fries', price: 99, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1074&q=80' }
    ],
    reviews: [
      { name: 'Aarav Joshi', rating: 4, comment: 'Juicy burgers, will order again.', date: '2023-07-11', avatar: 'https://randomuser.me/api/portraits/men/65.jpg' }
    ],
    photos: [
      'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=1115&q=80',
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1098&q=80'
    ]
  },
  'sweet-treats': {
    id: 'sweet-treats',
    name: 'Sweet Treats',
    cuisine: 'Desserts, Bakery',
    address: '987 Sugar Lane, North Branch, City',
    rating: 4.4,
    deliveryTime: '20-25 mins',
    costForOne: 150,
    menu: [
      { id: 21, name: 'Chocolate Cake', price: 250, category: 'veg', recommended: true, bestseller: false, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1089&q=80' },
      { id: 22, name: 'Blueberry Muffin', price: 120, category: 'veg', recommended: false, bestseller: true, image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1160&q=80' },
      { id: 23, name: 'Ice Cream Sundae', price: 180, category: 'veg', recommended: false, bestseller: false, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1127&q=80' }
    ],
    reviews: [
      { name: 'Kavya Reddy', rating: 5, comment: 'Best desserts in the city!', date: '2023-07-10', avatar: 'https://randomuser.me/api/portraits/women/56.jpg' },
      { name: 'Rohit Malhotra', rating: 4, comment: 'Great variety of sweets.', date: '2023-07-06', avatar: 'https://randomuser.me/api/portraits/men/78.jpg' }
    ],
    photos: [
      'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1160&q=80',
      'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1127&q=80'
    ]
  }
};

export const offers = [
  { title: '50% OFF', description: 'On your first order with Anand Food', code: 'ANAND50', validUntil: '2023-12-31', bgColor: 'gold-gradient', textColor: 'text-navy-900' },
  { title: 'Free Delivery', description: 'On orders above ₹300', code: 'FREEDEL', validUntil: '2023-11-30', bgColor: 'bg-navy-800', textColor: 'text-white' },
  { title: 'Weekend Special', description: '30% OFF on all orders every weekend', code: 'WEEKEND30', validUntil: '2023-12-31', bgColor: 'orange-gradient', textColor: 'text-white' }
];

export const coupons = [
  { title: 'FLAT ₹100 OFF', description: 'On orders above ₹499', code: 'ANAND100', validUntil: '2023-10-31' },
  { title: 'BUY 1 GET 1 FREE', description: 'On selected pizzas and burgers', code: 'BOGO', validUntil: '2023-11-15' },
  { title: '20% CASHBACK', description: 'On payments via Anand Pay', code: 'CASHBACK20', validUntil: '2023-12-31' },
  { title: 'FREE DESSERT', description: 'On orders above ₹699', code: 'SWEET', validUntil: '2023-10-25' }
];