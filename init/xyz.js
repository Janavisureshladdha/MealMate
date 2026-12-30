const sampleListings = [
    {
        title: "Masala Dosa",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 120
    },
    {
        title: "Paneer Butter Masala",
        size: ["Half", "Full"],
        image: "",
        location: "Mumbai, Maharashtra",
        price: 250
    },
    {
        title: "Veg Biryani",
        size: ["Regular", "Large"],
        image: "https://media.istockphoto.com/id/1705144040/photo/food-photos-various-entrees-appetizers-deserts-etc.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZZx3ydn7zEXoQ_nq5pTiAxt_zbhBvU_N1GnVMSKKOdw=",
        location: "Nashik, Maharashtra",
        price: 180
    },
    {
        title: "Cheese Pizza",
        size: ["Small", "Medium", "Large"],
        image: "https://images.unsplash.com/photo-1593504049359-74330189a345?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nagpur, Maharashtra",
        price: 299
    },
    {
        title: "Burger",
        size: ["Regular", "Large"],
        image: "https://plus.unsplash.com/premium_photo-1683619761468-b06992704398?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 150
    },
    {
        title: "White Sauce Pasta",
        size: ["Half", "Full"],
        image: "https://images.unsplash.com/photo-1662197480393-2a82030b7b83?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nanded, Maharashtra",
        price: 200
    },
    {
        title: "Veg Sandwich",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Aurangabad, Maharashtra",
        price: 90
    },
    {
        title: "Chocolate Brownie",
        size: ["Single", "Double"],
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Mumbai, Maharashtra",
        price: 110
    },
    {
        title: "Idli Sambar",
        size: ["2 Pieces", "4 Pieces"],
        image: "https://images.unsplash.com/photo-1680359871322-aabe6b33eff5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Kolhapur, Maharashtra",
        price: 80
    },
    {
        title: "Cold Coffee",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 130
    },
    {
        title: "Pav Bhaji",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Mumbai, Maharashtra",
        price: 140
    },
    {
        title: "Veg Manchurian",
        size: ["Half", "Full"],
        image: "https://media.istockphoto.com/id/1333973776/photo/cabbage-manchurian.webp?a=1&b=1&s=612x612&w=0&k=20&c=drYAU-yaRl1CepbzmBII1H7V2W9go_IqJ52z4FHLnwo=",
        location: "Nagpur, Maharashtra",
        price: 160
    },
    {
        title: "Margherita Pizza",
        size: ["Small", "Medium", "Large"],
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nashik, Maharashtra",
        price: 220
    },
    {
        title: "Pulav",
        size: ["Half", "Full"],
        image: "https://images.unsplash.com/photo-1788538397153-2d657cd6ca00?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 280
    },
    {
        title: "French Fries",
        size: ["Small", "Medium", "Large"],
        image: "https://images.unsplash.com/photo-1568782947821-3d660dacc7cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nanded, Maharashtra",
        price: 100
    },
    {
        title: "Momos",
        size: ["5 Pieces", "10 Pieces"],
        image: "",
        location: "Mumbai, Maharashtra",
        price: 120
    },
    {
        title: "Chocolate Milkshake",
        size: ["Regular", "Large"],
        image: "",
        location: "Aurangabad, Maharashtra",
        price: 150
    },
    {
        title: "Veg Thali",
        size: ["Regular", "Special"],
        image: "https://images.unsplash.com/photo-1742281258189-3b933879867a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Kolhapur, Maharashtra",
        price: 180
    },
    {
        title: "Chole Bhature",
        size: ["1 Plate", "2 Plates"],
        image: "",
        location: "Pune, Maharashtra",
        price: 130
    },
    {
        title: "Gulab Jamun",
        size: ["2 Pieces", "4 Pieces"],
        image: "",
        location: "Nashik, Maharashtra",
        price: 70
    },
    {
        title: "Club Sandwich",
        size: ["Regular", "Large"],
        image: "",
        location: "Nagpur, Maharashtra",
        price: 160
    },
    {
        title: "Cheese Garlic Bread",
        size: ["Regular", "Large"],
        image: "",
        location: "Mumbai, Maharashtra",
        price: 140
    },
    {
        title: "Rasmalai",
        size: ["2 Pieces", "4 Pieces"],
        image: "",
        location: "Nanded, Maharashtra",
        price: 100
    },
    {
        title: "Oreo Milkshake",
        size: ["Regular", "Large"],
        image: "",
        location: "Pune, Maharashtra",
        price: 170
    },
    {
        title: "Schezwan Noodles",
        size: ["Half", "Full"],
        image: "",
        location: "Aurangabad, Maharashtra",
        price: 190
    }
];

module.exports = { data: sampleListings };