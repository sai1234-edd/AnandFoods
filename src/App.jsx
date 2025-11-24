// App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RestaurantDetailPage from './pages/RestaurantDetailPage';
import CartPage from './pages/CartPage';
import PaymentPage from './pages/PaymentPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import LocationPage from './pages/LocationPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import OffersPage from './pages/OffersPage';
import AboutPage from './pages/AboutPage';
import RestaurantsPage from './pages/RestaurantsPage';

// Constants
const PAGES = {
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

// Hyderabad locations with coordinates
const HYDERABAD_LOCATIONS = [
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

// Enhanced restaurant data with locations and types
const RESTAURANTS_DATA = [
  // Biryani Restaurants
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
  {
    id: 11,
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
  },

  // Pizza Restaurants
  {
    id: 12,
    name: "Domino's Pizza",
    cuisine: "Pizza, Fast Food, Italian",
    rating: 4.3,
    deliveryTime: "20-30 min",
    costForOne: "₹300 for one",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Hitech City",
    location: { lat: 17.445, lng: 78.382 },
    reviews: 18900,
    isPureVeg: true,
    isBestseller: false,
    cuisineType: "pizza",
    offers: ["50% OFF"],
    diningRating: 4.0,
    nightlife: false,
    cost: 2
  },
  {
    id: 13,
    name: "Pizza Hut",
    cuisine: "Pizza, Italian, Fast Food",
    rating: 4.1,
    deliveryTime: "25-35 min",
    costForOne: "₹350 for one",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Madhapur",
    location: { lat: 17.448, lng: 78.391 },
    reviews: 15600,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "pizza",
    offers: ["BUY 1 GET 1"],
    diningRating: 4.2,
    nightlife: false,
    cost: 2
  },
  {
    id: 14,
    name: "Oven Story Pizza",
    cuisine: "Pizza, Italian, Fast Food",
    rating: 4.5,
    deliveryTime: "30-40 min",
    costForOne: "₹400 for one",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Gachibowli",
    location: { lat: 17.440, lng: 78.349 },
    reviews: 8900,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "pizza",
    offers: ["40% OFF"],
    diningRating: 4.3,
    nightlife: false,
    cost: 3
  },

  // Burger Restaurants
  {
    id: 15,
    name: "KFC",
    cuisine: "Fast Food, Chicken, Burgers",
    rating: 4.0,
    deliveryTime: "25-35 min",
    costForOne: "₹350 for one",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.425, lng: 78.408 },
    reviews: 22500,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "burger",
    offers: ["FREE FRIES"],
    diningRating: 4.1,
    nightlife: false,
    cost: 2
  },
  {
    id: 16,
    name: "McDonald's",
    cuisine: "Fast Food, Burgers, American",
    rating: 4.2,
    deliveryTime: "20-30 min",
    costForOne: "₹250 for one",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Banjara Hills",
    location: { lat: 17.413, lng: 78.445 },
    reviews: 31200,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "burger",
    offers: ["COMBO OFFER"],
    diningRating: 4.0,
    nightlife: false,
    cost: 1
  },
  {
    id: 17,
    name: "Burger King",
    cuisine: "Fast Food, Burgers, American",
    rating: 4.3,
    deliveryTime: "25-35 min",
    costForOne: "₹300 for one",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "KPHB",
    location: { lat: 17.494, lng: 78.399 },
    reviews: 18700,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "burger",
    offers: ["BUY 1 GET 1"],
    diningRating: 4.2,
    nightlife: false,
    cost: 2
  },

  // North Indian Restaurants
  {
    id: 18,
    name: "Punjabi Angithi",
    cuisine: "North Indian, Punjabi, Tandoor",
    rating: 4.4,
    deliveryTime: "35-45 min",
    costForOne: "₹500 for one",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.426, lng: 78.409 },
    reviews: 15600,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "north-indian",
    offers: ["20% OFF"],
    diningRating: 4.5,
    nightlife: false,
    cost: 3
  },
  {
    id: 19,
    name: "Dhaba Estd 1986",
    cuisine: "North Indian, Punjabi, Mughlai",
    rating: 4.6,
    deliveryTime: "30-40 min",
    costForOne: "₹450 for one",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Madhapur",
    location: { lat: 17.448, lng: 78.392 },
    reviews: 23400,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "north-indian",
    offers: ["FREE DELIVERY"],
    diningRating: 4.4,
    nightlife: false,
    cost: 3
  },

  // South Indian Restaurants
  {
    id: 20,
    name: "Chutneys",
    cuisine: "South Indian, Breakfast, Vegetarian",
    rating: 4.5,
    deliveryTime: "20-30 min",
    costForOne: "₹250 for one",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Banjara Hills",
    location: { lat: 17.412, lng: 78.444 },
    reviews: 31200,
    isPureVeg: true,
    isBestseller: true,
    cuisineType: "south-indian",
    offers: ["30% OFF"],
    diningRating: 4.6,
    nightlife: false,
    cost: 1
  },
  {
    id: 21,
    name: "Minerva Coffee Shop",
    cuisine: "South Indian, Vegetarian, Breakfast",
    rating: 4.3,
    deliveryTime: "25-35 min",
    costForOne: "₹200 for one",
    image: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Ameerpet",
    location: { lat: 17.437, lng: 78.448 },
    reviews: 28900,
    isPureVeg: true,
    isBestseller: true,
    cuisineType: "south-indian",
    offers: ["COMBO MEALS"],
    diningRating: 4.2,
    nightlife: false,
    cost: 1
  },

  // Chinese Restaurants
  {
    id: 22,
    name: "Mainland China",
    cuisine: "Chinese, Asian, Szechuan",
    rating: 4.4,
    deliveryTime: "35-45 min",
    costForOne: "₹600 for one",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.425, lng: 78.408 },
    reviews: 16700,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "chinese",
    offers: ["BUFFET OFFER"],
    diningRating: 4.5,
    nightlife: false,
    cost: 3
  },
  {
    id: 23,
    name: "Noodle Bar",
    cuisine: "Chinese, Asian, Thai",
    rating: 4.2,
    deliveryTime: "30-40 min",
    costForOne: "₹400 for one",
    image: "https://images.unsplash.com/photo-1552611052-33b04c5d4a17?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Gachibowli",
    location: { lat: 17.441, lng: 78.349 },
    reviews: 12300,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "chinese",
    offers: ["20% OFF"],
    diningRating: 4.1,
    nightlife: false,
    cost: 2
  },
  {
    id: 24,
    name: "Chinese Wok",
    cuisine: "Chinese, Fast Food, Asian",
    rating: 4.1,
    deliveryTime: "25-35 min",
    costForOne: "₹350 for one",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "KPHB",
    location: { lat: 17.495, lng: 78.401 },
    reviews: 9800,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "chinese",
    offers: ["FREE MANCHURIAN"],
    diningRating: 4.0,
    nightlife: false,
    cost: 2
  },

  // Dessert Restaurants
  {
    id: 25,
    name: "Baskin Robbins",
    cuisine: "Desserts, Ice Cream, Cakes",
    rating: 4.6,
    deliveryTime: "20-30 min",
    costForOne: "₹200 for one",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Madhapur",
    location: { lat: 17.448, lng: 78.391 },
    reviews: 15600,
    isPureVeg: true,
    isBestseller: true,
    cuisineType: "desserts",
    offers: ["BUY 1 GET 1"],
    diningRating: 4.5,
    nightlife: false,
    cost: 1
  },
  {
    id: 26,
    name: "Theobroma",
    cuisine: "Desserts, Bakery, Cakes",
    rating: 4.7,
    deliveryTime: "25-35 min",
    costForOne: "₹300 for one",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Banjara Hills",
    location: { lat: 17.413, lng: 78.445 },
    reviews: 13400,
    isPureVeg: true,
    isBestseller: true,
    cuisineType: "desserts",
    offers: ["20% OFF"],
    diningRating: 4.6,
    nightlife: false,
    cost: 2
  },

  // Thai Restaurants
  {
    id: 27,
    name: "Thai House",
    cuisine: "Thai, Asian, Seafood",
    rating: 4.5,
    deliveryTime: "35-45 min",
    costForOne: "₹700 for one",
    image: "https://images.unsplash.com/photo-1559314809-0f155186b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.426, lng: 78.409 },
    reviews: 8900,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "thai",
    offers: ["FREE SOUP"],
    diningRating: 4.6,
    nightlife: false,
    cost: 4
  },
  {
    id: 28,
    name: "Bangkok Street",
    cuisine: "Thai, Asian, Street Food",
    rating: 4.3,
    deliveryTime: "30-40 min",
    costForOne: "₹500 for one",
    image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Gachibowli",
    location: { lat: 17.440, lng: 78.348 },
    reviews: 6700,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "thai",
    offers: ["15% OFF"],
    diningRating: 4.2,
    nightlife: false,
    cost: 3
  },

  // Mexican Restaurants
  {
    id: 29,
    name: "California Burrito",
    cuisine: "Mexican, Fast Food, Tex-Mex",
    rating: 4.4,
    deliveryTime: "25-35 min",
    costForOne: "₹400 for one",
    image: "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Madhapur",
    location: { lat: 17.449, lng: 78.392 },
    reviews: 11200,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "mexican",
    offers: ["FREE NACHOS"],
    diningRating: 4.3,
    nightlife: false,
    cost: 2
  },
  {
    id: 30,
    name: "Taco Bell",
    cuisine: "Mexican, Fast Food, Tex-Mex",
    rating: 4.2,
    deliveryTime: "20-30 min",
    costForOne: "₹300 for one",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "KPHB",
    location: { lat: 17.494, lng: 78.399 },
    reviews: 15600,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "mexican",
    offers: ["COMBO MEAL"],
    diningRating: 4.1,
    nightlife: false,
    cost: 2
  },

  // Seafood Restaurants
  {
    id: 31,
    name: "Sea Shell",
    cuisine: "Seafood, Coastal, Mangalorean",
    rating: 4.6,
    deliveryTime: "35-45 min",
    costForOne: "₹800 for one",
    image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Jubilee Hills",
    location: { lat: 17.425, lng: 78.408 },
    reviews: 13400,
    isPureVeg: false,
    isBestseller: true,
    cuisineType: "seafood",
    offers: ["FRESH CATCH"],
    diningRating: 4.7,
    nightlife: false,
    cost: 4
  },
  {
    id: 32,
    name: "Coastal Express",
    cuisine: "Seafood, Coastal, Kerala",
    rating: 4.4,
    deliveryTime: "30-40 min",
    costForOne: "₹600 for one",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    area: "Gachibowli",
    location: { lat: 17.441, lng: 78.349 },
    reviews: 9800,
    isPureVeg: false,
    isBestseller: false,
    cuisineType: "seafood",
    offers: ["20% OFF"],
    diningRating: 4.3,
    nightlife: false,
    cost: 3
  },

  // Existing restaurants for other areas...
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
  }
];

// Calculate distance between two coordinates
const calculateDistance = (lat1, lon1, lat2, lon2) => {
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

const sampleOffers = [
  {
    title: "First Order Special",
    description: "Get 50% OFF up to ₹100 on your first order",
    code: "WELCOME50",
    validUntil: "31 Dec 2023",
    bgColor: "bg-gradient-to-r from-purple-500 to-pink-500",
    textColor: "text-white"
  },
  {
    title: "Free Delivery",
    description: "Free delivery on orders above ₹299",
    code: "FREEDEL",
    validUntil: "15 Jan 2024",
    bgColor: "bg-gradient-to-r from-green-500 to-blue-500",
    textColor: "text-white"
  }
];

const sampleCoupons = [
  {
    title: "Weekend Special",
    description: "30% off on all orders this weekend",
    code: "WEEKEND30",
    validUntil: "Sunday 11:59 PM"
  },
  {
    title: "Combo Offer",
    description: "Buy 1 Get 1 Free on selected items",
    code: "BOGO50",
    validUntil: "20 Dec 2023"
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const [currentLocation, setCurrentLocation] = useState(HYDERABAD_LOCATIONS[0]); // Start with KPHB
  const [cart, setCart] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menuFilter, setMenuFilter] = useState('all');
  const [offerIndex, setOfferIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('delivery');

  // Filter restaurants based on current location and active tab
  useEffect(() => {
    let filteredRestaurants = RESTAURANTS_DATA;

    // Filter by location (within 5km radius)
    if (currentLocation) {
      filteredRestaurants = RESTAURANTS_DATA.filter(restaurant => {
        const distance = calculateDistance(
          currentLocation.lat,
          currentLocation.lng,
          restaurant.location.lat,
          restaurant.location.lng
        );
        return distance <= 5; // Within 5km radius
      });
    }

    // Filter by active tab
    if (activeTab === 'dining') {
      filteredRestaurants = filteredRestaurants.filter(restaurant => restaurant.diningRating >= 4.0);
    } else if (activeTab === 'nightlife') {
      filteredRestaurants = filteredRestaurants.filter(restaurant => restaurant.nightlife);
    }

    setRestaurants(filteredRestaurants);
  }, [currentLocation, activeTab]);

  // Cart calculations
  const subtotal = cart.reduce((sum, item) => {
    const basePrice = item.price;
    const extrasPrice = item.extras ? item.extras.reduce((extraSum, extra) => extraSum + extra.price, 0) : 0;
    return sum + (basePrice + extrasPrice) * item.quantity;
  }, 0);

  const deliveryFee = subtotal > 299 ? 0 : 40;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Navigation function
  const navigate = (page, data = null) => {
    setCurrentPage(page);
    if (data && page === PAGES.RESTAURANT_DETAIL) {
      setSelectedRestaurant(data);
    }
  };

  // Cart functions
  const onAddToCart = (item, restaurantId) => {
    const existingItemIndex = cart.findIndex(
      cartItem => cartItem.id === item.id && cartItem.restaurantId === restaurantId
    );

    if (existingItemIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart(prev => [...prev, {
        ...item,
        restaurantId,
        quantity: 1
      }]);
    }
  };

  const onChangeQty = (itemId, restaurantId, change) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId && item.restaurantId === restaurantId) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
          return null;
        }
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const onCheckout = () => {
    navigate(PAGES.PAYMENT);
  };

  const onPlaceOrder = () => {
    navigate(PAGES.ORDER_CONFIRMATION);
  };

  const onBackHome = () => {
    setCart([]);
    navigate(PAGES.HOME);
  };

  // Location functions
  const onSelectLocation = (location) => {
    setCurrentLocation(location);
  };

  const onConfirmLocation = () => {
    navigate(PAGES.HOME);
  };

  // Auth functions
  const onSubmitAuth = (e) => {
    e.preventDefault();
    navigate(PAGES.HOME);
  };

  // Search function
  const onSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      const filtered = RESTAURANTS_DATA.filter(restaurant =>
        restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.area.toLowerCase().includes(query.toLowerCase())
      );
      setRestaurants(filtered);
    } else {
      // Reset to location-based restaurants
      const locationFiltered = RESTAURANTS_DATA.filter(restaurant => {
        const distance = calculateDistance(
          currentLocation.lat,
          currentLocation.lng,
          restaurant.location.lat,
          restaurant.location.lng
        );
        return distance <= 5;
      });
      setRestaurants(locationFiltered);
    }
  };

  // Restaurant selection
  const onSelectRestaurant = (restaurantId) => {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
      navigate(PAGES.RESTAURANT_DETAIL, restaurant);
    }
  };

  // Tab change handler
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // Notification function
  const showNotification = (message) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(message);
    } else {
      alert(message);
    }
  };

  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case PAGES.HOME:
        return (
          <HomePage
            restaurants={restaurants}
            currentLocation={currentLocation}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            onSelectRestaurant={onSelectRestaurant}
            navigate={navigate}
          />
        );

      case PAGES.RESTAURANTS:
        return (
          <RestaurantsPage
            restaurants={restaurants}
            onSelectRestaurant={onSelectRestaurant}
          />
        );

      case PAGES.RESTAURANT_DETAIL:
        return (
          <RestaurantDetailPage
            restaurant={selectedRestaurant}
            cart={cart}
            menuFilter={menuFilter}
            setMenuFilter={setMenuFilter}
            onAddToCart={onAddToCart}
            onChangeQty={onChangeQty}
            navigate={navigate}
          />
        );

      case PAGES.CART:
        return (
          <CartPage
            cart={cart}
            restaurants={restaurants}
            subtotal={subtotal}
            tax={tax}
            total={total}
            deliveryFee={deliveryFee}
            onChangeQty={onChangeQty}
            onCheckout={onCheckout}
            navigate={navigate}
          />
        );

      case PAGES.PAYMENT:
        return (
          <PaymentPage
            cart={cart}
            restaurants={restaurants}
            subtotal={subtotal}
            tax={tax}
            total={total}
            deliveryFee={deliveryFee}
            onPlaceOrder={onPlaceOrder}
            navigate={navigate}
          />
        );

      case PAGES.ORDER_CONFIRMATION:
        return (
          <OrderConfirmationPage
            onBackHome={onBackHome}
            orderDetails={{ total }}
          />
        );

      case PAGES.LOCATION:
        return (
          <LocationPage
            currentLocation={currentLocation}
            locations={HYDERABAD_LOCATIONS}
            onSelectLocation={onSelectLocation}
            onConfirm={onConfirmLocation}
          />
        );

      case PAGES.LOGIN:
        return <LoginPage onSubmit={onSubmitAuth} />;

      case PAGES.SIGNUP:
        return <SignupPage onSubmit={onSubmitAuth} />;

      case PAGES.OFFERS:
        return (
          <OffersPage
            offers={sampleOffers}
            coupons={sampleCoupons}
            offerIndex={offerIndex}
            setOfferIndex={setOfferIndex}
            showNotification={showNotification}
          />
        );

      case PAGES.ABOUT:
        return <AboutPage />;

      default:
        return (
          <HomePage
            restaurants={restaurants}
            currentLocation={currentLocation}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            onSelectRestaurant={onSelectRestaurant}
            navigate={navigate}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentPage={currentPage}
        navigate={navigate}
        currentLocation={currentLocation}
        cartCount={cartCount}
        onSearch={onSearch}
        restaurants={restaurants}
      />
      <main>
        {renderCurrentPage()}
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  <i className="fas fa-utensils"></i>
                </div>
                <span className="ml-2 text-xl font-bold text-yellow-400">Anand Food</span>
              </div>
              <p className="text-gray-400">Delivering happiness to your doorstep</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => navigate(PAGES.ABOUT)} className="hover:text-yellow-400">About Us</button></li>
                <li><button onClick={() => navigate(PAGES.OFFERS)} className="hover:text-yellow-400">Offers</button></li>
                <li><button onClick={() => navigate(PAGES.RESTAURANTS)} className="hover:text-yellow-400">Restaurants</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+91 9876543210</li>
                <li>support@anandfood.com</li>
                <li>Hyderabad, Telangana</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Download App</h3>
              <div className="space-y-2">
                <button className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                  <i className="fab fa-google-play mr-2"></i>
                  Google Play
                </button>
                <button className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                  <i className="fab fa-apple mr-2"></i>
                  App Store
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
            <p>&copy; 2024 Anand Food. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;