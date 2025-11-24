// src/data/constants.js
export const PAGES = {
  HOME: "home",
  RESTAURANTS: "restaurants",
  RESTAURANT_DETAIL: "restaurant-detail",
  OFFERS: "offers",
  ABOUT: "about",
  LOGIN: "login",
  SIGNUP: "signup",
  LOCATION: "location",
  CART: "cart",
  PAYMENT: "payment",
  ORDER_CONFIRMATION: "order-confirmation",
};

// Hyderabad areas with coordinates
export const HYDERABAD_LOCATIONS = [
  { name: "KPHB", area: "Kukatpally", lat: 17.494, lng: 78.399 },
  { name: "Gachibowli", area: "Gachibowli", lat: 17.440, lng: 78.348 },
  { name: "Madhapur", area: "Hitech City", lat: 17.448, lng: 78.391 },
  { name: "Jubilee Hills", area: "Jubilee Hills", lat: 17.425, lng: 78.408 },
  { name: "Banjara Hills", area: "Banjara Hills", lat: 17.412, lng: 78.444 },
  { name: "Hitech City", area: "Hitech City", lat: 17.445, lng: 78.381 },
  { name: "Ameerpet", area: "Ameerpet", lat: 17.437, lng: 78.448 },
  { name: "Secunderabad", area: "Secunderabad", lat: 17.439, lng: 78.498 },
  { name: "Charminar", area: "Old City", lat: 17.361, lng: 78.474 }
];

// Complete restaurant data with locations
export const RESTAURANTS_DATA = [
  // KPHB Area Restaurants
  {
    id: 1,
    name: "Pista House",
    cuisine: "Hyderabadi, Mughlai, Biryani",
    rating: 4.2,
    deliveryTime: "30-40 min",
    costForOne: "₹400 for one",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "KPHB",
    location: { lat: 17.495, lng: 78.401 },
    reviews: 36500,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "biryani",
    offers: ["20% OFF", "FREE DELIVERY"],
    diningRating: 4.1,
    nightlife: false,
    cost: 2
  },
  {
    id: 2,
    name: "Bawarchi",
    cuisine: "North Indian, Biryani, Chinese",
    rating: 4.4,
    deliveryTime: "25-35 min",
    costForOne: "₹350 for one",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "KPHB",
    location: { lat: 17.496, lng: 78.402 },
    reviews: 28400,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "biryani",
    offers: ["30% OFF"],
    diningRating: 4.3,
    nightlife: false,
    cost: 2
  },

  // Gachibowli Area Restaurants
  {
    id: 3,
    name: "Absolute Barbecues",
    cuisine: "North Indian, BBQ, Chinese",
    rating: 4.5,
    deliveryTime: "35-45 min",
    costForOne: "₹800 for one",
    image: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Gachibowli",
    location: { lat: 17.441, lng: 78.349 },
    reviews: 15200,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "bbq",
    offers: ["BUFFET OFFER"],
    diningRating: 4.6,
    nightlife: true,
    cost: 4
  },
  {
    id: 4,
    name: "Barbeque Nation",
    cuisine: "BBQ, North Indian, Chinese",
    rating: 4.3,
    deliveryTime: "40-50 min",
    costForOne: "₹750 for one",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Gachibowli",
    location: { lat: 17.442, lng: 78.350 },
    reviews: 18900,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "bbq",
    diningRating: 4.4,
    nightlife: true,
    cost: 4
  },

  // Madhapur Area Restaurants
  {
    id: 5,
    name: "Firangi Bake",
    cuisine: "Italian, Continental, Pizza",
    rating: 4.1,
    deliveryTime: "20-30 min",
    costForOne: "₹500 for one",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Madhapur",
    location: { lat: 17.449, lng: 78.392 },
    reviews: 8900,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "pizza",
    offers: ["40% OFF"],
    diningRating: 4.0,
    nightlife: false,
    cost: 3
  },
  {
    id: 6,
    name: "The Roastery Coffee House",
    cuisine: "Cafe, Continental, Beverages",
    rating: 4.6,
    deliveryTime: "25-35 min",
    costForOne: "₹350 for one",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Madhapur",
    location: { lat: 17.448, lng: 78.393 },
    reviews: 6700,
    isPureVeg: true,
    isBestseller: true,
    cuisineType: "cafe",
    diningRating: 4.7,
    nightlife: true,
    cost: 2
  },

  // Jubilee Hills Area Restaurants
  {
    id: 7,
    name: "Altitude 27",
    cuisine: "Multi-cuisine, Lounge, Bar",
    rating: 4.4,
    deliveryTime: "45-55 min",
    costForOne: "₹1200 for one",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.426, lng: 78.409 },
    reviews: 4200,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "multi-cuisine",
    diningRating: 4.5,
    nightlife: true,
    cost: 4
  },
  {
    id: 8,
    name: "10 Downing Street",
    cuisine: "Continental, Bar Food, European",
    rating: 4.2,
    deliveryTime: "40-50 min",
    costForOne: "₹900 for one",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.427, lng: 78.410 },
    reviews: 3800,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "continental",
    diningRating: 4.3,
    nightlife: true,
    cost: 4
  },

  // Banjara Hills Area Restaurants
  {
    id: 9,
    name: "Ohri's Banjara",
    cuisine: "Multi-cuisine, North Indian, Chinese",
    rating: 4.3,
    deliveryTime: "35-45 min",
    costForOne: "₹600 for one",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Banjara Hills",
    location: { lat: 17.413, lng: 78.445 },
    reviews: 12500,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "multi-cuisine",
    offers: ["20% OFF"],
    diningRating: 4.4,
    nightlife: false,
    cost: 3
  },

  // Charminar Area Restaurants
  {
    id: 10,
    name: "Shah Ghouse Cafe",
    cuisine: "Hyderabadi, Mughlai, Biryani",
    rating: 4.7,
    deliveryTime: "30-40 min",
    costForOne: "₹300 for one",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Charminar",
    location: { lat: 17.362, lng: 78.475 },
    reviews: 28900,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "biryani",
    offers: ["FREE DELIVERY"],
    diningRating: 4.2,
    nightlife: false,
    cost: 1
  }
];

// Calculate distance between two coordinates (Haversine formula)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
};