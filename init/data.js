const sampleListings = [
    {
        title: "Masala Dosa",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1694849789325-914b71ab4075?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 120
    },
    {
        title: "Paneer Butter Masala",
        size: ["Half", "Full"],
        image: "https://media.istockphoto.com/id/474476806/photo/panner-butter-masala-with-missi-roti.jpg?s=2048x2048&w=is&k=20&c=V_rqq7TuMqoxFIpF3vYGFr1sAgQW1adL4IhOZK8LuCo=",
        location: "Mumbai, Maharashtra",
        price: 250
    },
    {
        title: "Veg Biryani",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nashik, Maharashtra",
        price: 180
    },
    {
        title: "Cheese Pizza",
        size: ["Small", "Medium", "Large"],
        image: "https://media.istockphoto.com/id/451865971/photo/margherita-pizza.jpg?s=612x612&w=0&k=20&c=VZ0-ekK66bnnb6htxdvS9RVXyJYy_YmXbYycTZrB91o=",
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
        image: "https://images.unsplash.com/photo-1673081849580-2d36a09c8a6f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nanded, Maharashtra",
        price: 200
    },
    {
        title: "Veg Sandwich",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Aurangabad, Maharashtra",
        price: 90
    },
    {
        title: "Chocolate Brownie",
        size: ["Single", "Double"],
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Mumbai, Maharashtra",
        price: 110
    },
    {
        title: "Idli Sambar",
        size: ["2 Pieces", "4 Pieces"],
        image: "https://images.unsplash.com/photo-1680359873197-c3eb21ec05c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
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
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Mumbai, Maharashtra",
        price: 140
    },
    {
        title: "Veg Manchurian",
        size: ["Half", "Full"],
        image: "https://media.istockphoto.com/id/1208081427/photo/veg-manchurian-very-popular-chinese-snack-popular-in-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=kl_ow-0XvtnBoxUVtmeMOukIxZl0GxUsrq1_ROrUTak=",
        location: "Nagpur, Maharashtra",
        price: 160
    },
    {
        title: "Margherita Pizza",
        size: ["Small", "Medium", "Large"],
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nashik, Maharashtra",
        price: 220
    },
    {
        title: "Biryani",
        size: ["Half", "Full"],
        image: "https://plus.unsplash.com/premium_photo-1694141252774-c937d97641da?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 280
    },
    {
        title: "French Fries",
        size: ["Small", "Medium", "Large"],
        image: "https://plus.unsplash.com/premium_photo-1683121324474-83460636b0ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nanded, Maharashtra",
        price: 100
    },
    {
        title: "Momos",
        size: ["5 Pieces", "10 Pieces"],
        image: "https://images.unsplash.com/photo-1664138218128-2dcf791a9d27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Mumbai, Maharashtra",
        price: 120
    },
    {
        title: "Chocolate Milkshake",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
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
        image: "https://images.unsplash.com/photo-1788602564560-9bcbf0f9acb6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 130
    },
    {
        title: "Gulab Jamun",
        size: ["2 Pieces", "4 Pieces"],
        image: "https://media.istockphoto.com/id/163064596/photo/gulab-jamun.webp?a=1&b=1&s=612x612&w=0&k=20&c=F_5_AgCdrsecO13W-wiuCZAwYZPBpN3UETTyYtQQlLM=",
        location: "Nashik, Maharashtra",
        price: 70
    },
    {
        title: "Club Sandwich",
        size: ["Regular", "Large"],
        image: "https://plus.unsplash.com/premium_photo-1739389293711-626ff36acde4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Nagpur, Maharashtra",
        price: 160
    },
    {
        title: "Cheese Garlic Bread",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Mumbai, Maharashtra",
        price: 140
    },
    {
        title: "Rasmalai",
        size: ["2 Pieces", "4 Pieces"],
        image: "https://media.istockphoto.com/id/697442766/photo/angoori-rasmalai-or-anguri-ras-malai-is-an-indian-dessert-made-from-cottage-cheese-which-is.webp?a=1&b=1&s=612x612&w=0&k=20&c=M3-1XAqJ7NVJF1g3a6HW4KfbgWuDaEgNc9PO_2yzdGs=",
        location: "Nanded, Maharashtra",
        price: 100
    },
    {
        title: "Oreo Milkshake",
        size: ["Regular", "Large"],
        image: "https://images.unsplash.com/photo-1619158401201-8fa932695178?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Pune, Maharashtra",
        price: 170
    },
    {
        title: "Schezwan Noodles",
        size: ["Half", "Full"],
        image: "https://images.unsplash.com/photo-1789990661705-e3e3764971e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        location: "Aurangabad, Maharashtra",
        price: 190
    }
];

module.exports = { data: sampleListings };