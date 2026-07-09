import capeTownCover from "../assets/listing/CapeTown/CapeTown1.jpg";
import capeTownLivingRoom from "../assets/listing/CapeTown/living-room.jpg";
import capeTownBedroom from "../assets/listing/CapeTown/bedroom.jpg";

import durbanCover from "../assets/listing/Durban/Durban1.jpg";
import durbanLivingRoom from "../assets/listing/Durban/living-room.jpg";
import durbanBedroom from "../assets/listing/Durban/bedroom.jpg";
import durbanKitchen from "../assets/listing/Durban/kitchen.jpg";
import durban_LivingRoom from "../assets/listing/Durban/living-room2.jpg";

import johannesburgCover from "../assets/listing/Johannesburg/Johannesburg1.jpg";
import johannesburgLivingRoom from "../assets/listing/Johannesburg/living-room.jpg";
import johannesburgBedroom from "../assets/listing/Johannesburg/bedroom.jpg";
import johannesburgBathroom from "../assets/listing/Johannesburg/bathroom.jpg";
import johannesburgPool from "../assets/listing/Johannesburg/pool.jpg";

import pretoriaCover from "../assets/listing/Pretoria/Pretoria1.jpg";
import pretoriaLivingRoom from "../assets/listing/Pretoria/living-room.jpg";
import pretoriaBedroom from "../assets/listing/Pretoria/bedroom.jpg";
import pretoriaBathroom from "../assets/listing/Pretoria/bathroom.jpg";
import pretoriaKitchen from "../assets/listing/Pretoria/kitchen.jpg";

const listing = [
  {
    id: 1,
    title: "Modern Apartment in Cape Town",
    location: "Cape Town",
    description:
      "A stylish modern apartment in the heart of Cape Town, offering comfort, convenience, and easy access to popular attractions, restaurants, and the waterfront.",
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    price: 1200,
    rating: 4.8,
    reviews: 45,

    amenities: ["Wifi", "Pool", "Kitchen", "Parking"],

    weeklyDiscount: 100,
    cleaningFee: 50,
    serviceFee: 70,
    occupancyTaxes: 30,

    images: [capeTownCover, capeTownLivingRoom, capeTownBedroom],
  },

  {
    id: 2,
    title: "Cozy Beachfront Villa in Durban",
    location: "Durban",
    description:
      "Enjoy a luxurious stay in this spacious villa featuring elegant interiors, breathtaking views, and premium amenities, ideal for families and group getaways.",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    price: 2000,
    rating: 4.9,
    reviews: 38,
    amenities: ["Wifi", "Pool", "Kitchen", "Parking"],
    weeklyDiscount: 150,
    cleaningFee: 60,
    serviceFee: 80,
    occupancyTaxes: 40,
    images: [durbanCover, durbanLivingRoom, durbanBedroom, durbanKitchen, durban_LivingRoom],
  },
  {
    id: 3,
    title: "Luxury Penthouse in Johannesburg",
    location: "Johannesburg",
    description:
      "Experience the vibrant energy of Johannesburg in this stylish and comfortable property, perfectly located near popular attractions, dining, and business hubs.",
    guests: 4,
    bedrooms: 3,
    bathrooms: 2,
    price: 3000,
    rating: 4.9,
    reviews: 25,
    amenities: ["Wifi", "Pool", "Kitchen", "Parking"],
    weeklyDiscount: 200,
    cleaningFee: 70,
    serviceFee: 90,
    occupancyTaxes: 50,
    images: [johannesburgCover, johannesburgLivingRoom, johannesburgBedroom, johannesburgBathroom, johannesburgPool],
  },
  {
    id: 4,
    title: "Charming Cottage in Pretoria",
    location: "Pretoria",
    description:
      "A peaceful cottage surrounded by nature, perfect for families or small groups looking for a comfortable stay in Pretoria.",

    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    price: 1500,
    rating: 4.7,
    reviews: 30,

    amenities: ["Wifi", "Kitchen", "Parking"],
    weeklyDiscount: 100,
    cleaningFee: 50,
    serviceFee: 70,
    occupancyTaxes: 30,
    images: [pretoriaCover, pretoriaLivingRoom, pretoriaBedroom, pretoriaBathroom, pretoriaKitchen],
  },
];

export default listing;
