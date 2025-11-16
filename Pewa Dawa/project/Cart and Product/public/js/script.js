// Product data with enhanced information
const products = [
    {
        id: 1,
        name: "Advanced Hair Growth Cream 100ml",
        category: "haircare",
        price: 2480,
        originalPrice: null,
        image: "https://m.media-amazon.com/images/I/61AJUn5cpeL._SL1080_.jpg",
        description: "Premium hair growth formula with natural ingredients for stronger, healthier hair.",
        badge: "bestseller",
        rating: 4.8
    },
    {
        id: 2,
        name: "Nivea Deep Anti-Perspirant Roll-on 50ml",
        category: "skincare",
        price: 320,
        originalPrice: 600,
        image: "https://img.nivea.com/-/media/miscellaneous/media-center-items/0/9/e/366161-web_1010x1180_transparent_png.webp?mw=960&hash=BB8EABEF5DB822751EF8EF694D29A53E",
        description: "Long-lasting protection with 48-hour freshness guarantee.",
        badge: "sale",
        rating: 4.6
    },
    {
        id: 3,
        name: "MYDAWA Multivitamin Tablets 30's",
        category: "supplements",
        price: 600,
        originalPrice: null,
        image: "https://media.mydawa.com/Images/Products/0ed321c9-4c98-4d38-abe0-84d2dce15d0a.JPG",
        description: "Complete daily nutrition with essential vitamins and minerals.",
        badge: "new",
        rating: 4.9
    },
    {
        id: 4,
        name: "Johnson's Baby Lotion 250ml",
        category: "baby",
        price: 420,
        originalPrice: null,
        image: "https://images.ctfassets.net/3vnc73o2e0fb/1LqZbuv9Fvu9SkKXYsIrZR/2b4a5950f621858953589f73ce9e7758/jns_381371175604_500ml_00000_1000wx1000h.jpeg?fm=webp&w=1024",
        description: "Gentle moisturizing lotion specially formulated for baby's delicate skin.",
        badge: null,
        rating: 4.7
    },
    {
        id: 5,
        name: "Bioderma Sensibio H2O 250ml",
        category: "skincare",
        price: 1250,
        originalPrice: 1450,
        image: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
        description: "Gentle micellar water for sensitive skin cleansing and makeup removal.",
        badge: "sale",
        rating: 4.8
    },
    {
        id: 6,
        name: "Omega 3 Fish Oil Capsules 60's",
        category: "supplements",
        price: 2200,
        originalPrice: null,
        image: "https://www.goodlife.co.ke/wp-content/smush-webp/2021/09/ULTRA-OMEGA-369-CAPS-60S.jpg.webp",
        description: "High-quality fish oil for heart and brain health support.",
        badge: "bestseller",
        rating: 4.7
    },
    {
        id: 7,
        name: "Cantu Shea Butter Leave-in Conditioner 340g",
        category: "haircare",
        price: 750,
        originalPrice: null,
        image: "https://www.jessicabrown.co.ke/wp-content/uploads/2024/05/shea-butter-leave-in-conditioning-repair-hair-cream-340grams-1-587x800.jpg",
        description: "Nourishing leave-in treatment for dry, damaged hair with natural shea butter.",
        badge: null,
        rating: 4.6
    },
    {
        id: 8,
        name: "Panadol Extra Tablets 24's",
        category: "medicine",
        price: 240,
        originalPrice: null,
        image: "https://i-cf65.ch-static.com/content/dam/cf-consumer-healthcare/panadol-reborn/en_IE/newpackshots202406/IRE-Extra-24s.jpg?auto=format",
        description: "Fast-acting pain relief with paracetamol and caffeine for enhanced effectiveness.",
        badge: null,
        rating: 4.5
    },
    {
        id: 9,
        name: "Cetaphil Gentle Skin Cleanser 250ml",
        category: "skincare",
        price: 4260,
        originalPrice: null,
        image: "https://www.goodlife.co.ke/wp-content/smush-webp/2021/09/CETAPHIL-GENTLE-CLEANSER-250ML.jpg.webp",
        description: "Mild, non-irritating cleanser suitable for all skin types including sensitive skin.",
        badge: "new",
        rating: 4.8
    },
    {
        id: 10,
        name: "Huggies Dry Comfort Diapers Size 3 (64's)",
        category: "baby",
        price: 1350,
        originalPrice: 1500,
        image: "https://www.peekaboo.ke/cdn/shop/files/b9e16125-7e14-4d07-9073-e343b1c1310d_720x.jpg?v=1744311829",
        description: "Ultra-absorbent diapers with 12-hour protection and comfort fit.",
        badge: "sale",
        rating: 4.7
    },
    {
        id: 11,
        name: "Vitamin C 1000mg Effervescent Tablets 20's",
        category: "supplements",
        price: 450,
        originalPrice: null,
        image: "https://faizpharmacy.com/wp-content/uploads/2022/02/glenceeadult.jpg",
        description: "High-potency vitamin C for immune system support and antioxidant protection.",
        badge: "bestseller",
        rating: 4.6
    },
    {
        id: 12,
        name: "L'Oréal Revitalift Day Cream SPF 30 50ml",
        category: "skincare",
        price: 1200,
        originalPrice: null,
        image: "https://deliverypharmacyke.com/wp-content/uploads/2020/10/LOREAL-REVITALIFT-HYDRATING-DAY-CREAM-ANTI-WRINKLE-EXTRA-FIRMING-50ml.jpg",
        description: "Anti-aging day cream with sun protection and pro-retinol formula.",
        badge: null,
        rating: 4.7
    },
    {
        id: 13,
        name: "Dove Beauty Bar Original 135g",
        category: "skincare",
        price: 280,
        originalPrice: 350,
        image: "https://www.goodlife.co.ke/wp-content/smush-webp/2024/06/Dove-Soap-Beauty-Cream-Deep-135G-600x483.jpeg.webp",
        description: "Moisturizing beauty bar with 1/4 moisturizing cream for soft, smooth skin.",
        badge: "sale",
        rating: 4.5
    },
    {
        id: 14,
        name: "Johnson's Baby Shampoo 200ml",
        category: "baby",
        price: 380,
        originalPrice: null,
        image: "https://cdn.mafrservices.com/sys-master-root/h7a/hf9/26758566772766/9816_main.jpg?im=Resize=480",
        description: "No-tears formula that's as gentle to eyes as pure water, hypoallergenic.",
        badge: null,
        rating: 4.9
    },
    {
        id: 15,
        name: "Head & Shoulders Anti-Dandruff Shampoo 500ml",
        category: "haircare",
        price: 650,
        originalPrice: null,
        image: "https://hemlock.co.ke/wp-content/uploads/2024/01/Head-Shoulders-Smooth-Silky-Shampoo-500ml.jpg",
        description: "Clinically proven formula that fights dandruff and leaves hair clean and fresh.",
        badge: null,
        rating: 4.4
    },
    {
        id: 16,
        name: "Calcium + Vitamin D3 Tablets 30's",
        category: "supplements",
        price: 520,
        originalPrice: null,
        image: "https://media.mydawa.com/Images/Products/4e9b6f21-a354-4fb4-a3bb-8fbffc84021b.JPG",
        description: "Essential bone health support with optimal calcium and vitamin D3 combination.",
        badge: "new",
        rating: 4.8
    },
    { 
        id: 17,
        name: "2 Pack Nivea Black Invisible Men Rollon Fresh 50ml",
        category: "skincare",
        price: 650,
        originalPrice: null,
        image: "https://m.media-amazon.com/images/I/61PMiFfikjL.jpg",
        description: "Long-lasting invisible protection with 48-hour freshness for men.",
        badge: null,
        rating: 4.5
    },

    {
        id: 18,
        name: "2 Pack Nivea Cherry Blossom & Jojoba Oil 400ml",
        category: "skincare",
        price: 890,
        originalPrice: null,
        image: "https://cdn.dsmcdn.com/mnresize/600/-/ty1571/prod/QC/20240925/09/70ca72f2-954f-3e7b-bf46-31303b4dec64/1_org_zoom.jpg",
        description: "Nourishing body lotion with cherry blossom and jojoba oil for soft skin.",
        badge: null,
        rating: 4.6
    },
    {
        id: 19,
        name: "2 Pack Nivea Cool Kick Lotion for Men 400ml",
        category: "skincare",
        price: 1080,
        originalPrice: null,
        image: "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/71/082586/1.jpg?3630",
        description: "Cooling body lotion specially formulated for men's skin needs.",
        badge: null,
        rating: 4.4
    },
    {
        id: 20,
        name: "2 Pack Nivea Creme Soft Shower Gel 250ml Women",
        category: "skincare",
        price: 720,
        originalPrice: null,
        image: "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/27771750/2024/4/12/b7d3d41a-c3b6-4429-845c-a897ca64a06f1712914098222NiveaWomenSetOf2PearlBeautyRadianceWhitePearlsDeodorantSpray1.jpg",
        description: "Gentle shower gel with moisturizing cream for soft, smooth skin.",
        badge: null,
        rating: 4.7
    },
    {
        id: 21,
        name: "2 pack Nivea Deep Anti-Perspirant Roll-on 50ml",
        category: "skincare",
        price: 1080,
        originalPrice: 650,
        image: "https://aapharmacy.com.my/cdn/shop/products/sg-11134201-23010-5rbnkvep8vlv3b.jpg?v=1698906844",
        description: "Deep protection anti-perspirant with 48-hour effectiveness.",
        badge: "sale",
        rating: 4.5
    },
    {
        id: 22,
        name: "2 Pack Nivea Deep Lotion Men 400ml",
        category: "skincare",
        price: 850,
        originalPrice: null,
        image: "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/61/082586/1.jpg?4650",
        description: "Deep moisturizing lotion designed specifically for men's skin.",
        badge: null,
        rating: 4.6
    },
    {
        id: 23,
        name: "2 Pack Nivea Deep Shower Gel For Men 250ml",
        category: "skincare",
        price: 1680,
        originalPrice: null,
        image: "https://image.kilimall.com/kenya/shop/store/goods/8916/2023/07/1690612755513fb530c96e51e42ef8732935da9d77f51.jpg",
        description: "Invigorating shower gel with deep cleansing action for men.",
        badge: null,
        rating: 4.4
    },
    {
        id: 24,
        name: "2 Pack Nivea Lip Balm Black Berry Shine",
        category: "skincare",
        price: 420,
        originalPrice: null,
        image: "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/70/082586/1.jpg?3623",
        description: "Moisturizing lip balm with blackberry shine for soft, glossy lips.",
        badge: null,
        rating: 4.3
    },
    {
        id: 25,
        name: "2 Pack Nivea Lip Balm Hydro Care SPF 15",
        category: "skincare",
        price: 450,
        originalPrice: null,
        image: "https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
        description: "Hydrating lip balm with SPF 15 sun protection for daily care.",
        badge: null,
        rating: 4.5
    },
    {
        id: 26,
        name: "2 Pack Nivea Lip Balm Men Active Care SPF15",
        category: "skincare",
        price: 480,
        originalPrice: null,
        image: "https://m.media-amazon.com/images/I/71obP1GOCtL.jpg",
        description: "Active care lip balm for men with SPF 15 protection.",
        badge: null,
        rating: 4.4
    },
    {
        id: 27,
        name: "2 Pack Nivea Nourishing Body Lotion 200ml Women",
        category: "skincare",
        price: 960,
        originalPrice: null,
        image: "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/082586/1.jpg?3695",
        description: "Rich nourishing body lotion for women's daily skin care routine.",
        badge: null,
        rating: 4.6
    },
    {
        id: 28,
        name: "2 Pack Nivea Nourishing Cocoa Body Lotion 200ml",
        category: "skincare",
        price: 680,
        originalPrice: null,
        image: "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/67/9683682/1.jpg?0891",
        description: "Luxurious cocoa-infused body lotion for deep nourishment.",
        badge: null,
        rating: 4.7
    },
    {
        id: 29,
        name: "2 Pack Nivea Pearl & Beauty Spray for Women",
        category: "skincare",
        price: 750,
        originalPrice: null,
        image: "https://m.media-amazon.com/images/I/41DVfhqy63L._UF1000,1000_QL80_.jpg",
        description: "Pearl-infused beauty spray for radiant, glowing skin.",
        badge: null,
        rating: 4.5
    },
    {
        id: 30,
        name: "2 Pack Nivea Radiant&Beauty Adv. Care Lotion 400ML",
        category: "skincare",
        price: 1450,
        originalPrice: 1550,
        image: "https://image.kilimall.com/kenya/shop/store/goods/8916/2023/10/169641951581662f681f51fcb4bb3932303660004a18c.jpg?x-image-process=image/format,webp/resize,w_720",
        description: "Advanced care lotion for radiant and beautiful skin.",
        badge: "sale",
        rating: 4.8
    },
    {
        id: 31,
        name: "2 Pack Nivea Shea Smooth Body 200ml Women",
        category: "skincare",
        price: 640,
        originalPrice: null,
        image: "https://image.kilimall.com/kenya/shop/store/goods/8916/2023/07/1690466171634c583a678db9e4f95986ec4ed93a5c0da.jpg",
        description: "Shea butter enriched body lotion for smooth, soft skin.",
        badge: null,
        rating: 4.6
    },
    {
        id: 32,
        name: "2+1 Anashe Perfect Lip 107",
        category: "skincare",
        price: 1350,
        originalPrice: null,
        image: "https://cdn.mafrservices.com/sys-master-root/hd4/hfa/26756846813214/134531_main.jpg?im=Resize=480",
        description: "Perfect lip color with long-lasting formula in shade 107.",
        badge: "bestseller",
        rating: 4.2
    },
    {
        id: 33,
        name: "2+1 Anashe Perfect Lip 108",
        category: "skincare",
        price: 1450,
        originalPrice: null,
        image: "https://e-mart.co.ke/image/cache/catalog/%201%20downloads%20/NO-%20PHARM/91eec799-7682-43a5-95ff-230e255f5817-removebg-preview-800x800.png",
        description: "Perfect lip color with long-lasting formula in shade 108.",
        badge: null,
        rating: 4.2
    },
    {
        id: 34,
        name: "2+1 Anashe Perfect Lip 112",
        category: "skincare",
        price: 1350,
        originalPrice: null,
        image: "https://e-mart.co.ke/image/cache/catalog/%201%20downloads%20/NO-%20PHARM/5a4e4c14-97a4-425c-812e-0ef3c4b12b72-removebg-preview-800x800.png",
        description: "Perfect lip color with long-lasting formula in shade 112.",
        badge: null,
        rating: 4.2
    },
    {
        id: 35,
        name: "2+1 Garnier AHA + BHA Charcoal Anti-Blemish Serum",
        category: "skincare",
        price: 2405,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNgzI1zE9EtnRCOmsaLIDA6qSs0sP7ZAnO3g&s",
        description: "Powerful anti-blemish serum with AHA, BHA and charcoal for clear skin.",
        badge: "new",
        rating: 4.7
    },
    {
        id: 36,
        name: "2+1 Garnier Chamomile Tissue Mask 1s",
        category: "skincare",
        price: 380,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR33MGqfJlLAQ32toux3tYMhtweBBBtkUs8lA&s",
        description: "Soothing chamomile tissue mask for sensitive skin care.",
        badge: null,
        rating: 4.4
    },
    {
        id: 37,
        name: "2+1 Garnier Even & Matte Gentle Cleans.Foam 100ml",
        category: "skincare",
        price: 590,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxK8a7vlKiGKVgurNrzyE6luyX4eRoEQv2SQ&s",
        description: "Gentle cleansing foam for even and matte skin finish.",
        badge: null,
        rating: 4.5
    },
    {
        id: 38,
        name: "2+1 Garnier Even & Matte Vit.C Booster serum 30ml",
        category: "skincare",
        price: 1350,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPMqXq4tiQXaGy2kArkdUGdBQPyPkACLX78A&s",
        description: "Vitamin C booster serum for brighter, more even skin tone.",
        badge: "bestseller",
        rating: 4.8
    },
    {
        id: 39,
        name: "2+1 Garnier Even&Matte Cream Very Oily Skin 40ml",
        category: "skincare",
        price: 880,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg9_9ZUaDPEf8F5LNR9_UHsZwa3nZOaEz9cQ&s",
        description: "Specialized cream for very oily skin with mattifying effect.",
        badge: null,
        rating: 4.6
    },
    {
        id: 40,
        name: "2+1 Garnier Green Tea Tissue Mask 1s",
        category: "skincare",
        price: 480,
        originalPrice: null,
        image: "https://www.superdupercosmetics.co.ke/wp-content/uploads/2020/09/Garnier-SkinActive-Hydra-Bomb-Tissue-Face-Mask-Green-Tea-1.png.webp",
        description: "Purifying green tea tissue mask for refreshed skin.",
        badge: null,
        rating: 4.5
    },
    {
        id: 41,
        name: "2+1 Garnier Micellar Cleans.Water Sensitive 400ml",
        category: "skincare",
        price: 780,
        originalPrice: null,
        image: "https://www.true.co.ke/cdn/shop/products/Garnier-SkinActive-Micellar-Cleansing-Water-400ml_1024x1024.jpg?v=1635939950",
        description: "Gentle micellar cleansing water for sensitive skin.",
        badge: null,
        rating: 4.7
    },
    {
        id: 42,
        name: "2+1 Garnier Pomegranate Tissue Mask 1s",
        category: "skincare",
        price: 380,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQwc8iFo5aPQBoKD10tklTu03juSNtw_ZqEA&s",
        description: "Antioxidant-rich pomegranate tissue mask for glowing skin.",
        badge: null,
        rating: 4.4
    },
    {
        id: 43,
        name: "2+1 Garnier Pure Active 3in1 Wash/Scrub/Mask150ml",
        category: "skincare",
        price: 1300,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiL6XkbKi7_0mM8qPUjuZirHXwdVzmLYlNhw&s",
        description: "Multi-purpose 3-in-1 product for washing, scrubbing and masking.",
        badge: null,
        rating: 4.6
    },
    {
        id: 44,
        name: "2+1 Garnier Pure Active Blackhead peel off mask",
        category: "skincare",
        price: 450,
        originalPrice: null,
        image: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
        description: "Effective peel-off mask for blackhead removal and pore cleansing.",
        badge: null,
        rating: 4.5
    },
    {
        id: 45,
        name:  "Amoxicillin 250mg Capsules 10's",
        category: "medicine",
        price: 120,
        originalPrice: null,
        image: "https://wellonapharma.com/admincms/product_img/product_resize_img/amoxicillin-250mg-capsules_1618818051.jpg",
        description: "Antibiotic capsules for bacterial infections treatment.",
        badge: null,
        rating: 4.3
    },
    {
        id: 46,
        name: "Amoxicillin 500mg Capsules 10's",
        category: "medicine",
        price: 180,
        originalPrice: null,
        image: "https://wellonapharma.com/admincms/product_img/product_resize_img/amoxicillin-capsules-manufacturers_1638448827.jpg",
        description: "Higher strength antibiotic capsules for severe bacterial infections.",
        badge: null,
        rating: 4.3
    },
    {
        id: 47,
        name: "2+1 Garnier Pure Active Intensive Charcoal 3 in 1",
        category: "skincare",
        price: 980,
        originalPrice: null,
        image: "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/Pure-Active-3in1-Charcoal_Media-Librarycopy.jpg",
        description: "Intensive charcoal treatment for deep pore cleansing.",
        badge: null,
        rating: 4.6
    },
    {
        id: 48,
        name: "2+1 Garnier Pure Active Purifying Pore Toner 200ml",
        category: "skincare",
        price: 900,
        originalPrice: null,
        image: "https://www.beautyclick.co.ke/wp-content/smush-webp/2024/01/WhatsApp-Image-2024-11-27-at-09.33.52_bd73e69a.jpg.webp",
        description: "Purifying toner for minimizing pores and controlling oil.",
        badge: null,
        rating: 4.5
    },
    {
        id: 49,
        name: "2+1 Huggies Dry Comfort Pants Size 3 62s",
        category: "baby",
        price: 2030,
        originalPrice: null,
        image: "https://www.peekaboo.ke/cdn/shop/products/Huggies_Dry_Comfort_Diapers_Size_3_7-13kg_-_62_Pieces.jpg?v=1686447503",
        description: "Comfortable diaper pants with 12-hour protection for active babies.",
        badge: null,
        rating: 4.8
    },
    {
        id: 50,
        name: "2+1 Omega 3 1000mg Capsules 30's",
        category: "supplements",
        price: 1050,
        originalPrice: null,
        image: "https://nowfoodsegypt.com/wp-content/uploads/2024/09/1649_v7.png",
        description: "High-potency omega-3 fish oil capsules for heart and brain health.",
        badge: "bestseller",
        rating: 4.7
    },
    {
        id: 51,
        name: "2+1 Katya Goat milk pure soap 100g",
        category: "skincare",
        price: 240,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmBLU-72Kpz_Vfujjr_VSme0WwMQV4ImoXGA&s",
        description: "Pure goat milk soap for gentle cleansing and moisturizing.",
        badge: null,
        rating: 4.5
    },
    {
        id: 52,
        name: "2+1 Maybelline Lifter Gloss NU 003 Moon",
        category: "skincare",
        price: 1900,
        originalPrice: null,
        image: "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/MAYBELLINELIFTERGLOSS025TAFFY1.jpg.webp",
        description: "Volumizing lip gloss with hyaluronic acid in Moon shade.",
        badge: "new",
        rating: 4.6
    },
    {
        id: 53,
        name: "2+1 Maybelline Lifter Gloss NU 004 Silk",
        category: "skincare",
        price: 1250,
        originalPrice: null,
        image: "https://static.wixstatic.com/media/8832f2_396974e12d9c4fa1abe3e29ec041dccb~mv2.jpg/v1/fill/w_268,h_399,al_c,q_85,usm_0.66_1.00_0.01/8832f2_396974e12d9c4fa1abe3e29ec041dccb~mv2.jpg",
        description: "Volumizing lip gloss with hyaluronic acid in Silk shade.",
        badge: null,
        rating: 4.6
    },
    {
        id: 54,
        name: "2+1 Maybelline Lifter Gloss NU 005 Petal",
        category: "skincare",
        price: 1125,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNDgfdQXQDtDbsFYC-4HBBi5eJ_uB9dw0hKQ&s",
        description: "Volumizing lip gloss with hyaluronic acid in Petal shade.",
        badge: null,
        rating: 4.6
    },
    {
        id: 55,
        name: "2+1 Maybelline Lifter Gloss NU 009 Topaz",
        category: "skincare",
        price: 2180,
        originalPrice: null,
        image: "https://www.goodlife.co.ke/wp-content/uploads/2022/07/1133495-Maybelline-lifter-gloss-NU-009-topaz.jpg",
        description: "Volumizing lip gloss with hyaluronic acid in Topaz shade.",
        badge: null,
        rating: 4.6
    },
    {
        id: 56,
        name: "2+1 Maybelline Superstay Matte Ink 50 Voyager",
        category: "skincare",
        price: 1680,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx5BLCT5UO56YxAgf1408_8EC8Pa59RhYPCg&s",
        description: "Long-lasting liquid lipstick with matte finish in Voyager shade.",
        badge: "bestseller",
        rating: 4.7
    },
    {
        id: 57,
        name: "2+1 Maybelline Superstay Matte InkCity 130 S.S",
        category: "skincare",
        price: 1580,
        originalPrice: null,
        image: "https://deliverypharmacyke.com/wp-content/uploads/2021/10/MAYBELLINE-SUPERSTAY-MATTE-INK-CITY-130-SELF-STATER-600x600.jpg",
        description: "Long-lasting liquid lipstick with matte finish in City shade.",
        badge: null,
        rating: 4.7
    },
    {
        id: 58,
        name: "2+1 Molfix Pants Jumbo Size 5 X-L(15-20Kg)52's",
        category: "baby",
        price: 1400,
        originalPrice: null,
        image: "https://babymart.co.ke/wp-content/uploads/2023/03/molfix-pants-5.jpg",
        description: "Extra-large diaper pants for toddlers weighing 15-20kg.",
        badge: null,
        rating: 4.8
    },
    {
        id: 60,
        name: "2+1 NipNap Black & White Junior 18's",
        category: "baby",
        price: 680,
        originalPrice: null,
        image: "https://greenspoon.co.ke/wp-content/uploads/2023/11/Greenspoon-nipnap-junior12-22kg-3948.jpg",
        description: "Junior size diapers with black and white design for comfort.",
        badge: null,
        rating: 4.5
    },
    {
        id: 61,
        name: "2+1 NipNap Diaper Mini 48's",
        category: "baby",
        price: 900,
        originalPrice: null,
        image: "https://e-mart.co.ke/image/cache/catalog/%201%20downloads%20/CARREFOUR/New%20uploads/A_NIPNAP_2_SMALL-removebg-preview-800x800.png",
        description: "Mini size diapers for newborns and small babies.",
        badge: null,
        rating: 4.6
    },
    {
        id: 62,
        name: "2+1 NipNap Diaper New Born 48's",
        category: "baby",
        price: 920,
        originalPrice: null,
        image: "https://cdn.mafrservices.com/pim-content/KEN/media/product/174046/1726668003/174046_main.jpg?im=Resize=480",
        description: "Specially designed diapers for newborn babies with gentle care.",
        badge: null,
        rating: 4.7
    },
    {
        id: 63,
        name: "2+1 Olay Beauty Fluid Reg.Normal/Dry/Combo 100ml",
        category: "skincare",
        price: 890,
        originalPrice: null,
        image: "https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
        description: "Multi-purpose beauty fluid for normal, dry and combination skin.",
        badge: null,
        rating: 4.5
    },
    {
        id: 64,
        name: "2+1 Olay Body Wash Birch Water&Lav 650ml",
        category: "skincare",
        price: 1820,
        originalPrice: null,
        image: "https://m.media-amazon.com/images/I/51nlOKLEP4L._SL1107_.jpg",
        description: "Refreshing body wash with birch water and lavender.",
        badge: null,
        rating: 4.6
    },
    {
        id: 65,
        name: "2+1 Olay Body Wash Daily Moisture 650ml",
        category: "skincare",
        price: 1080,
        originalPrice: null,
        image: "https://m.media-amazon.com/images/I/51zsfjf75BS._UF1000,1000_QL80_.jpg",
        description: "Daily moisturizing body wash for soft, hydrated skin.",
        badge: null,
        rating: 4.7
    },
    {
        id: 66,
        name: "2+1 Olay Total Effect Moisturiser Day Spf15 50ml",
        category: "skincare",
        price: 950,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd6PhWpERK6iLFHJfP4e-ne4fnGfEhxV9vVg&s",
        description: "7-in-1 anti-aging day moisturizer with SPF 15 protection.",
        badge: "bestseller",
        rating: 4.8
    },
    {
        id: 67,
        name: "7 in 1 Olay Total Effect Moisturiser Night 50ml",
        category: "skincare",
        price: 4500,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStzRRpEKrdzsPvav_HgfFd3zlSOEztEzUBhg&s",
        description: "7-in-1 anti-aging night moisturizer for overnight repair.",
        badge: null,
        rating: 4.8
    },
    {
        id: 68,
        name: "2+1 Quest Once a Day Iron Plus 30s",
        category: "supplements",
        price: 870,
        originalPrice: null,
        image: "https://www.healthyu.co.ke/wp-content/uploads/2019/11/QUEST-ONCE-A-DAY-IRON-PLUS-30S.png",
        description: "Once daily iron supplement with added vitamins for energy.",
        badge: null,
        rating: 4.4
    },
    {
        id: 69,
        name: "2+1 SHEA MOIST DAILY HYDRATION COND 384ml",
        category: "haircare",
        price: 850,
        originalPrice: null,
        image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
        description: "Daily hydrating conditioner with shea butter for dry hair.",
        badge: null,
        rating: 4.6
    },
    {
        id: 70,
        name: "2+1 SHEA MOIST MANUKA HONEY&YOG TREATMENT 8OZ",
        category: "haircare",
        price: 3400,
        originalPrice: null,
        image: "https://assets.unileversolutions.com/v1/2242431.png",
        description: "Intensive hair treatment with manuka honey and yogurt.",
        badge: null,
        rating: 4.7
    },
    {
        id: 71,
        name: "2+1 Shea Moist.Conditioning Curl &Style Milk236ml",
        category: "haircare",
        price: 2500,
        originalPrice: null,
        image: "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/SheaMoistureCoconut_HibiscusCurl_StyleMilk-237mL.jpg",
        description: "Curl defining and styling milk for natural curls.",
        badge: null,
        rating: 4.5
    },
    {
        id: 72,
        name: "2+1 Softcare Gold Diaper Hc Midi M-42",
        category: "baby",
        price: 950,
        originalPrice: null,
        image: "https://cdn.mafrservices.com/sys-master-root/h34/he8/29145086361630/153575_main.jpg?im=Resize=480",
        description: "Premium gold series diapers with high comfort for medium size.",
        badge: null,
        rating: 4.6
    },
    {
        id: 73,
        name: "2+1 Uncover Face Mask Beautiful (Green Tea)",
        category: "skincare",
        price: 350,
        originalPrice: null,
        image: "https://www.true.co.ke/cdn/shop/files/UncoverIamBeautifulGreenTeaDetoxifyingSheetMask_1024x1024.png?v=1729263432",
        description: "Purifying green tea face mask for beautiful, clear skin.",
        badge: null,
        rating: 4.4
    },
    {
        id: 74,
        name: "2+1 Uncover Face Mask Brilliant (Vitamin C)",
        category: "skincare",
        price: 350,
        originalPrice: null,
        image: "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/I-am-brilliant-Vitamin-C-Brightening-Sheet-Mask-100-jpg-1-1536x1536.webp",
        description: "Brightening vitamin C face mask for radiant skin.",
        badge: null,
        rating: 4.5
    },
    {
        id: 75,
        name: "2+1 Uncover Face Mask Cool (Aloe Vera)",
        category: "skincare",
        price: 350,
        originalPrice: null,
        image: "https://www.true.co.ke/cdn/shop/files/UncoverIamCoolAloeVeraCalmingSheetMask.png?v=1729263794",
        description: "Cooling aloe vera face mask for soothing and hydration.",
        badge: null,
        rating: 4.6
    },
    {
        id: 76,
        name: "2+1 VitaHealth Cod Liver Oil 100ml",
        category: "supplements",
        price: 800,
        originalPrice: null,
        image: "https://www.goodlife.co.ke/wp-content/uploads/2022/07/VITAHEALTH-COD-LIVER-OIL-100ML.jpg",
        description: "Pure cod liver oil rich in vitamins A and D for health support.",
        badge: null,
        rating: 4.5
    },
    {
        id: 77,
        name: "2+1NipNap Diaper Midi 44's",
        category: "baby",
        price: 880,
        originalPrice: null,
        image: "https://cdn.mafrservices.com/sys-master-root/h5a/hb8/30860250546206/174044_main.jpg?im=Resize=480",
        description: "Medium size diapers with superior absorption and comfort.",
        badge: null,
        rating: 4.6
    },
    {
        id: 78,
        name: "2baconil Patches 14mg Step 2 7's",
        category: "medicine",
        price: 1250,
        originalPrice: null,
        image: "https://cdn01.pharmeasy.in/dam/products_otc/260425/rusan-2baconil-14mg-step-2-nicotine-patch-wrap-of-7-s-helps-quit-smoking-6.1-1734510736.jpg",
        description: "Nicotine replacement patches for smoking cessation - Step 2.",
        badge: null,
        rating: 4.3
    },
    {
        id: 79,
        name: "2baconil Patches 21mg Step 1 7's",
        category: "medicine",
        price: 1350,
        originalPrice: null,
        image: "https://cdn01.pharmeasy.in/dam/products_otc/260426/rusan-2baconil-21mg-step-1-nicotine-patch-wrap-of-7-s-helps-quit-smoking-6.1-1734510736.jpg",
        description: "Nicotine replacement patches for smoking cessation - Step 1.",
        badge: null,
        rating: 4.4
    },
    {
        id: 80,
        name: "2baconil Patches 7mg Step 3 7's",
        category: "medicine",
        price: 1150,
        originalPrice: null,
        image: "https://cdn01.pharmeasy.in/dam/products_otc/260427/rusan-2baconil-7mg-step-3-nicotine-patch-wrap-of-7-s-helps-quit-smoking-6.1-1734510736.jpg",
        description: "Nicotine replacement patches for smoking cessation - Step 3.",
        badge: null,
        rating: 4.3
    },
    {
        id: 81,
        name: "Aloe Vera Gel with Vitamin E & Tea Tree Oil",
        category: "skincare",
        price: 600,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5g8kXy9f8Z5jYxJmWl5a8eGqv9nV9sFh4zA&s",
        description: "Soothing aloe vera gel enriched with vitamin E and tea tree oil.",
        badge: null,
        rating: 4.5
    },
    {
      id: 82,
      "name": "Bare Advanced Hair Growth Serum 200ml",
      "category": "haircare",
      "price": 1966.18,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/61AJUn5cpeL._UF1000,1000_QL80_.jpg",
      "description": "Nourishing lotion designed to strengthen hair follicles and reduce hair loss.",
      "badge": null,
      "rating": 4.0
    },
    {
      "id": 83,
      "name": "Advanced Hair Growth Shampoo 350ml",
      "category": "haircare",
      "price": 1324.98,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/71Z+A3h3n-L._UF350,350_QL80_.jpg",
      "description": "Gentle shampoo formulated to cleanse and promote healthy hair growth.",
      "badge": null,
      "rating": 4.3
    },
    {
      "id": 84,
      "name": "2 Pack Nivea Black Invisible Men Rollon Fresh 50ml",
      "category": "men-care",
      "price": 748,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/8121bzcs-zL._UF894,1000_QL80_.jpg",
      "description": "Long-lasting deodorant protection with fresh scent for men.",
      "badge": null,
      "rating": 4.1
    },
    {
      "id": 85,
      "name": "Pella Anti Cellulite Cream 120ml",
      "category": "skincare",
      "price": 718.23,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/71izFCYe75L._UF894,1000_QL80_.jpg",
      "description": "Targeted cream to reduce the appearance of cellulite and improve skin texture.",
      "badge": null,
      "rating": 3.8
    },
    {
      "id": 86,
      "name": "Vitamare Anti-Cellulite 100ml",
      "category": "skincare",
      "price": 1219.89,
      "originalPrice": null,
      "image": "https://www.sdi-paris.com/img_s1/67992/boutique/vita-mare-anti-cellulite.png",
      "description": "Premium anti-cellulite treatment with natural ingredients.",
      "badge": null,
      "rating": 4.4
    },
    {
      "id": 87,
      "name": "Vitamare Anti-wrinkle 30ml",
      "category": "skincare",
      "price": 1840.23,
      "originalPrice": null,
      "image": "https://dmmc.co.ke/wp-content/uploads/2020/03/q42.png",
      "description": "Advanced anti-aging cream to reduce fine lines and wrinkles.",
      "badge": null,
      "rating": 4.6
    },
    {
      "id": 88,
      "name": "Vitamare Body Milk 100ml",
      "category": "skincare",
      "price": 1289.57,
      "originalPrice": null,
      "image": "https://cdn.faire.com/fastly/dcd52c07e8968866485ff61c9331b9d53fc1d5c462ff3aed7f21aa69ade44dac.jpeg?bg-color=FFFFFF&canvas=1440:1440&dpr=1&fit=bounds&format=jpg&height=1440&width=1440",
      "description": "Nourishing body milk for soft and smooth skin.",
      "badge": null,
      "rating": 4.2
    },
    {
      "id": 89,
      "name": "Melcam 7.5mg Tablets 100's",
      "category": "medications",
      "price": 243.75,
      "originalPrice": null,
      "image": "https://s.turbifycdn.com/aah/yhst-135855760451349/meloxicam-7-5mg-100ct-tablet-manufacture-may-vary-71.jpg",
      "description": "Anti-inflammatory medication for pain and inflammation relief.",
      "badge": null,
      "rating": 4.0
    },
    {
      "id": 90,
      "name": "2 Pack Nivea Nourishing Body Lotion 400ml",
      "category": "skincare",
      "price": 538,
      "originalPrice": null,
      "image": "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/082586/1.jpg?3695",
      "description": "Deeply nourishing body lotion for women's skin care needs.",
      "badge": null,
      "rating": 4.5
    },
    {
      "id": 91,
      "name": "Stevia Sweet Care Sweetener Sachets 50's",
      "category": "supplements",
      "price": 572.24,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/71tGsZypHgL.jpg",
      "description": "Natural stevia sweetener sachets, perfect sugar substitute.",
      "badge": null,
      "rating": 4.0
    },
    {
      "id": 92,
      "name": "Osteocare Bone Supplement Tablets 30's",
      "category": "supplements",
      "price": 138.69,
      "originalPrice": null,
      "image": "https://digitalcontent.api.tesco.com/v2/media/ghs/f38710a9-c582-4f8d-a596-9c5c16bf697f/a1b70af3-80c6-42e3-aa88-b458e4f033b2_724099815.jpeg?h=960&w=960",
      "description": "Essential bone health supplement with calcium and vitamin D.",
      "badge": null,
      "rating": 4.2
    },
    {
      "id": 93,
      "name": "Cetaphil Baby Daily Lotion 300ml",
      "category": "baby-care",
      "price": 843,
      "originalPrice": null,
      "image": "https://www.chspharmacy.ae/media/catalog/product/cache/872539f56e123ebefcdcb1f6944e4b27/2/9/295.1062122_1.png",
      "description": "Gentle daily moisturizing lotion specially formulated for baby's delicate skin.",
      "badge": null,
      "rating": 4.7
    },
    {
      "id": 94,
      "name": "Johnson's Oil Control Facial Cream 50ml",
      "category": "skincare",
      "price": 565,
      "originalPrice": null,
      "image": "https://shopmamatega.com/cdn/shop/products/3574661170138_c13bf183-64cf-49cb-83ac-4ef956ceb96d.png?v=1702113374",
      "description": "Oil control facial cream for balanced and healthy-looking skin.",
      "badge": null,
      "rating": 4.1
    },
    {
      "id": 95,
      "name": " Amoxicillin 250mg Capsules 10's",
      "category": "medications",
      "price": 32.22,
      "originalPrice": null,
      "image": "https://5.imimg.com/data5/GN/KS/VJ/SELLER-10593466/amoxicillin-capsules-250-mg.jpeg",
      "description": "Antibiotic medication for bacterial infections treatment.",
      "badge": null,
      "rating": 4.0
    },
    {
      "id": 96,
      "name": "Maybelline Lifter Gloss NU 003 Moon",
      "category": "beauty",
      "price": 3610.02,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/31Me3FvfQCL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_PIRIOFOURANDHALF-medium,BottomLeft,30,-20_ZA6%252C610,500,900,420,420,AmazonEmber,50,4,0,0_QL100_.jpg",
      "description": "Glossy lip product for enhanced lip volume and shine.",
      "badge": null,
      "rating": 4.3
    },
    {
      "id": 97,
      "name": "Olay Beauty Fluid Reg.Normal/Dry/Combo 100ml",
      "category": "skincare",
      "price": 4337.51,
      "originalPrice": null,
      "image": "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/30/876789/1.jpg?1760",
      "description": "Multi-purpose beauty fluid for normal, dry, and combination skin types.",
      "badge": null,
      "rating": 4.4
    },
    {
      "id": 98,
      "name": "Olay Total Effect Moisturiser Day Spf15 50ml",
      "category": "skincare",
      "price": 9435.00,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/716xr721NPL._UF1000,1000_QL80_.jpg",
      "description": "Complete day moisturizer with SPF 15 protection and anti-aging benefits.",
      "badge": null,
      "rating": 4.6
    },
    {
      "id": 99,
      "name": "Dilatrend 12.5mg Tablets 30's",
      "category": "medications",
      "price": 1598.00,
      "originalPrice": null,
      "image": "https://medicalstore.com.pk/wp-content/uploads/2020/05/13568DILATREND-TAB-25MG-30S.png",
      "description": "Cardiovascular medication for heart and blood pressure management.",
      "badge": null,
      "rating": 4.0
    },
    {
      "id": 100,
      "name": "Dove Baby Head to Toe Wash Rich Moisture 200ml",
      "category": "baby-care",
      "price": 237.58,
      "originalPrice": null,
      "image": "https://assets.unileversolutions.com/v1/38416612.png",
      "description": "Gentle head-to-toe wash for baby's delicate skin with rich moisturizing formula.",
      "badge": null,
      "rating": 4.8
    },
    {
      "id": 101,
      "name": "Dove Beauty Finish 150ml",
      "category": "personal-care",
      "price": 364.77,
      "originalPrice": null,
      "image": "https://assets.unileversolutions.com/v1/124765169.png",
      "description": "Deodorant spray with long-lasting freshness and skin care benefits.",
      "badge": null,
      "rating": 4.2
    },
    {
      "id": 102,
      "name": "Axe 3in1 Body/Hair/Face Wash Refreshed 250ml",
      "category": "men-care",
      "price": 255.93,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/517XtvlSlcL.jpg",
      "description": "All-in-one wash for body, hair, and face with refreshing scent.",
      "badge": null,
      "rating": 4.1
    },
    {
      "id": 103,
      "name": "Colgate Max Fresh Clean Mint 130g",
      "category": "oral-care",
      "price": 127.96,
      "originalPrice": null,
      "image": "https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-Colgate-max-fresh-mint-2-of-1.jpg",
      "description": "Toothpaste with cooling crystals for fresh breath and clean teeth.",
      "badge": null,
      "rating": 4.3
    },
    {
      "id": 104,
      "name": "Always Maxi Thick Extra Long 7's",
      "category": "feminine-care",
      "price": 86.93,
      "originalPrice": null,
      "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
      "description": "Sanitary pads with extra protection and comfort for all-day confidence.",
      "badge": null,
      "rating": 4.4
    },
    {
      "id": 105,
      "name": "Panadol Advance 500mg Tablets 100's",
      "category": "medications",
      "price": 385.13,
      "originalPrice": null,
      "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
      "description": "Fast-acting pain relief medication for headaches and body aches.",
      "badge": null,
      "rating": 4.5
    },
    {
      "id": 106,
      "name": "Huggies Dry Comfort Size 3 (5-9)Kgs 36's",
      "category": "babycare",
      "price": 702.14,
      "originalPrice": null,
      "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
      "description": "Comfortable diapers with excellent absorption for active babies.",
      "badge": null,
      "rating": 4.6
    },
    {
      "id": 107,
      "name": "Pampers Midi Size 3 (6-10Kg) 32's",
      "category": "babycare",
      "price": 755.51,
      "originalPrice": null,
      "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop",
      "description": "Premium baby diapers with superior comfort and protection.",
      "badge": null,
      "rating": 4.7
    },
    {
      "id": 108,
      "name": "Dettol Antiseptic 500ml",
      "category": "antiseptics",
      "price": 959.65,
      "originalPrice": null,
      "image": "https://cdn.mafrservices.com/pim-content/KEN/media/product/13242/13242_main.jpg?im=Resize=480",
      "description": "Antiseptic solution for wound cleaning and general disinfection.",
      "badge": null,
      "rating": 4.5
    },
    {
      "id": 109,
      "name": "Gillette Mach 3 Catridge 4's",
      "category": "men personal care",
      "price": 786.48,
      "originalPrice": null,
      "image": "https://m.media-amazon.com/images/I/718Vmj9THoL._UF1000,1000_QL80_.jpg",
      "description": "Precision razor cartridges for a close and comfortable shave.",
      "badge": null,
      "rating": 4.4
    },
    {
      "id": 110,
      "name": "Neutrogena Hydro Boost Gel Cream 50ml",
      "category": "skincare",
      "price": 1785.00,
      "originalPrice": null,
      "image": "https://www.neutrogena.co.uk/sites/neutrogena_uk/files/product-images/gel_cream_reduced.png",
      "description": "Lightweight gel cream with hyaluronic acid for intense hydration.",
      "badge": null,
      "rating": 4.6
    },
  {
    "id": 111,
    "name": "Herbal Aloe Essence Shampoo",
    "category": "haircare",
    "price": 780,
    "originalPrice": null,
    "image": "https://images.ctfassets.net/xq8n4mwvbz58/YDYPXBnZpy5camk9UsjEN/ec3b2c5d0ccccf522a2a473b6f8d6fb9/BS_Flowerbomb_Modul_8.png?fm=webp&q=70",
    "description": "Nourishing shampoo infused with aloe essence for silky smooth hair.",
    "badge": "new",
    "rating": 4.6
  },
  {
    "id": 112,
    "name": "Natural Vitamin C Serum",
    "category": "skincare",
    "price": 1250,
    "originalPrice": null,
    "image": "https://sokoloko.co.ke/cdn/shop/products/item_XL_11098771_15290648.jpg?v=1541327745",
    "description": "Brightening serum with natural vitamin C for radiant skin.",
    "badge": "bestseller",
    "rating": 4.8
  },
    {
    "id": 113,
    "name": "Adol Extra Tablets 48's",
    "category": "pain relief",
    "price": 241.4,
    "originalPrice": null,
    "image": "https://p1-cdn.myaster.com/1aster-prod-media/media/catalog/product/1/0/1000378_1new.jpg?width=800&height=800",
    "description": "Extra strength pain relief tablets.",
    "badge": "bestseller",
    "rating": 4.6
  },
  {
    "id": 114,
    "name": "Adol Syrup 100ml",
    "category": "pain relief",
    "price": 100.0,
    "originalPrice": null,
    "image": "https://m2.alhabibpharmacy.net/media/catalog/product/N/e/New_image_6090020066_0.jpg",
    "description": "Paracetamol syrup for children.",
    "badge": "recommended",
    "rating": 4.4
  },
  {
    "id": 115,
    "name": "Adol Tablets 500mg 100's",
    "category": "pain relief",
    "price": 280.0,
    "originalPrice": null,
    "image": "https://sidalih.com/cdn/shop/files/adol-500-mjm-24-krs-630391_fa075885-e61d-4679-803a-5c171d511c87.jpg?v=1724701470",
    "description": "Paracetamol tablets for pain relief and fever.",
    "badge": "popular",
    "rating": 4.5
  },
  {
    "id": 116,
    "name": "Panadol Advance Tablets 100's",
    "category": "pain relief",
    "price": 314.0,
    "originalPrice": null,
    "image": "https://shop.rangechem.co.ke/wp-content/uploads/2024/03/panadol-advance-100s-1.png",
    "description": "Pain relief and anti-inflammatory tablets.",
    "badge": "popular",
    "rating": 4.3
  },
  {
    "id": 117,
    "name": "Advantix for Dogs 4-10kg 1's",
    "category": "pet care",
    "price": 950.0,
    "originalPrice": null,
    "image": "https://example.com/product40.jpg",
    "description": "Topical flea and tick treatment for dogs.",
    "badge": "veterinary",
    "rating": 4.7
  },
  {
    "id": 118,
    "name": "Advantix for Dogs Over 25kg 1's",
    "category": "pet care",
    "price": 1300.0,
    "originalPrice": null,
    "image": "https://theroyalpets.com/wp-content/uploads/2019/09/advantix-for-extra-large-dogs-over-25kg.jpg",
    "description": "Advanced flea and tick prevention for large dogs.",
    "badge": "veterinary",
    "rating": 4.7
  },
  {
    "id": 119,
    "name": "Advantix for Dogs Up to 4kg 1's",
    "category": "pet care",
    "price": 900.0,
    "originalPrice": null,
    "image": "https://iperverde.it/cdn/shop/products/piccolo_1.jpg?v=1648626151",
    "description": "Tick and flea repellent for small dogs.",
    "badge": "veterinary",
    "rating": 4.7
  },
  {
    "id": 120,
    "name": "Aerius Syrup 100ml",
    "category": "pharmacy",
    "price": 625.0,
    "originalPrice": null,
    "image": "https://dmmc.co.ke/wp-content/uploads/2020/03/Aerius-0.5-mg-per-ml-Syrup-150ml.jpg",
    "description": "Antihistamine syrup for allergy relief.",
    "badge": "recommended",
    "rating": 4.4
  },
  {
    "id": 121,
    "name": "Aerius Tablets 5mg 10's",
    "category": "allergies",
    "price": 800.0,
    "originalPrice": null,
    "image": "https://www.aerius.ca/sites/g/files/vrxlpx28816/files/2020-06/aerius-en_0.png",
    "description": "Non-drowsy allergy relief tablets.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 122,
    "name": "Afrin Nasal Spray 15ml",
    "category": "respiratory",
    "price": 410.0,
    "originalPrice": null,
    "image": "https://www.afrin.com/sites/g/files/vrxlpx55486/files/2022-09/afrin-PDP-original.jpg",
    "description": "Nasal decongestant spray for quick relief.",
    "badge": "popular",
    "rating": 4.6
  },
    {
    "id": 123,
    "name": "AftaMed Gel 10ml",
    "category": "ulcers and pain relief",
    "price": 1050.0,
    "originalPrice": null,
    "image": "https://ncdn.solidblanc.com/files/products/5060176730014.jpg",
    "description": "Gel for treatment of mouth ulcers and irritation.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 124,
    "name": "AftaMed Mouthwash 150ml",
    "category": "oral-care",
    "price": 1550.0,
    "originalPrice": null,
    "image": "https://cdn11.bigcommerce.com/s-f8566/images/stencil/1280x1280/products/3415/4327/aftamed-Mouth-Wash-150ml__95921.1553940371.jpg?c=2",
    "description": "Mouthwash for oral ulcers and hygiene.",
    "badge": "recommended",
    "rating": 4.4
  },
  {
    "id": 125,
    "name": "Agnus Tablets 100's",
    "category": "menstrual care",
    "price": 460.0,
    "originalPrice": null,
    "image": "https://www.apohealth.de/cdn/shop/files/00739484_01_939x939.jpg?v=1753979895",
    "description": "Vitamin and supplement tablets for wellness.",
    "badge": "bestseller",
    "rating": 4.2
  },
  {
    "id": 126,
    "name": "Air Queen Breeze Face Mask 1's",
    "category": "personal care",
    "price": 100.0,
    "originalPrice": null,
    "image": "https://handstations.co.uk/wp-content/uploads/2021/09/Product-1.jpg",
    "description": "Reusable face mask with advanced filtration.",
    "badge": "featured",
    "rating": 4.6
  },
  {
    "id": 128,
    "name": "Air Queen Nano Mask 1's",
    "category": "personal care",
    "price": 150.0,
    "originalPrice": null,
    "image": "https://down-ph.img.susercontent.com/file/sg-11134207-7qved-livf4uz4qygn15",
    "description": "High-efficiency nano-fiber face mask.",
    "badge": "featured",
    "rating": 4.7
  },
  {
    "id": 129,
    "name": "Albuterol Inhaler 200D",
    "category": "pharmacy",
    "price": 450.0,
    "originalPrice": null,
    "image": "https://media.istockphoto.com/id/1447315057/photo/asthma-inhaler-isolated-on-a-white-background.jpg?s=612x612&w=0&k=20&c=wma5_q8tqJKsrfnCxA0MmcMR9-aO3siqXN9qp0kpnPo=",
    "description": "Fast-acting inhaler for asthma and bronchospasm.",
    "badge": "bestseller",
    "rating": 4.8
  },
  {
    "id": 130,
    "name": "Aldactone Tablets 25mg 30's",
    "category": "pharmacy",
    "price": 1000.0,
    "originalPrice": null,
    "image": "https://uitccommerce-media.b-cdn.net/products/22139.webp",
    "description": "Diuretic tablets used to treat fluid retention.",
    "badge": "prescription",
    "rating": 4.3
  },
  {
    "id": 131,
    "name": "Aldomet Tablets 250mg 30's",
    "category": "pharmacy",
    "price": 920.0,
    "originalPrice": null,
    "image": "https://kuludonline.com/cdn/shop/files/42378.jpg?v=1746709079",
    "description": "Medication for high blood pressure.",
    "badge": "prescription",
    "rating": 4.2
  },
  {
    "id": 132,
    "name": "Algesia Gel 30g",
    "category": "pharmacy",
    "price": 180.0,
    "originalPrice": null,
    "image": "https://www.labpharmedic.com/img/pharmedic/analgesicos/descripcion/Algesia%20Gel.webp",
    "description": "Topical pain relief gel.",
    "badge": "popular",
    "rating": 4.4
  },
  {
    "id": 133,
    "name": "Algesia Gel 50g",
    "category": "pharmacy",
    "price": 270.0,
    "originalPrice": null,
    "image": "https://i.ebayimg.com/images/g/ghsAAOSwF8VlCcpw/s-l1200.jpg",
    "description": "Larger pack of topical pain relief gel.",
    "badge": "popular",
    "rating": 4.4
  },
    {
    "id": 134,
    "name": "Alka Seltzer Tablets 10's",
    "category": "pharmacy",
    "price": 350.0,
    "originalPrice": null,
    "image": "https://www.alkaseltzer.com/sites/g/files/vrxlpx55586/files/styles/desktop_1000xauto/public/2024-09/alka-seltzer-product-container-as-extrastrength-upsetstomachrelief-eff-tablets-skinny-526x526.jpg?itok=MzEa_KFh",
    "description": "Effervescent tablets for indigestion and heartburn relief.",
    "badge": "classic",
    "rating": 4.3
  },
  {
    "id": 135,
    "name": "Allercet Tablets 10mg 10's",
    "category": "pharmacy",
    "price": 190.0,
    "originalPrice": null,
    "image": "https://www.fedeltyhealthcare.com/wp-content/uploads/2023/10/Cetirizine-Allercet-contract-manufacturing-bulk-exporter-supplier-wholesaler.jpg",
    "description": "Antihistamine tablets for allergy relief.",
    "badge": "popular",
    "rating": 4.4
  },
  {
    "id": 136,
    "name": "Allersoothe Tablets 25mg 50's",
    "category": "pharmacy",
    "price": 640.0,
    "originalPrice": null,
    "image": "https://cornerchemist.com.au/cdn/shop/files/allersoothe_25.jpg?v=1747746163",
    "description": "Allergy relief tablets with sedative effect.",
    "badge": "recommended",
    "rating": 4.2
  },
  {
    "id": 137,
    "name": "Alliswell Cough Syrup 100ml",
    "category": "pharmacy",
    "price": 220.0,
    "originalPrice": null,
    "image": "https://example.com/product59.jpg",
    "description": "Cough relief syrup for dry and productive coughs.",
    "badge": "bestseller",
    "rating": 4.5
  },
  {
    "id": 138,
    "name": "Alomide Eye Drops 5ml",
    "category": "pharmacy",
    "price": 880.0,
    "originalPrice": null,
    "image": "https://innovamed.com/wp-content/uploads/2022/05/Images_for_Innova_website_Part12_8__96135__57584.1652133028.1280.1280-370x370.png",
    "description": "Anti-allergy eye drops for itch and redness.",
    "badge": "prescription",
    "rating": 4.3
  },
  {
    "id": 139,
    "name": "Alpha Lipoic Acid Capsules 600mg 30's",
    "category": "supplements",
    "price": 1400.0,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/717+aWYMidL._UF894,1000_QL80_.jpg",
    "description": "Antioxidant support for nerve and metabolic health.",
    "badge": "featured",
    "rating": 4.6
  },
  {
    "id": 140,
    "name": "Alpen No Added Sugar Muesli 560g",
    "category": "nutrition",
    "price": 960.0,
    "originalPrice": null,
    "image": "https://cdn.mafrservices.com/sys-master-root/h42/h76/16872064811038/31037_main.jpg?im=Resize=1700",
    "description": "Healthy breakfast muesli with no added sugar.",
    "badge": "healthy",
    "rating": 4.4
  },
  {
    "id": 141,
    "name": "Alphagan Eye Drops 5ml",
    "category": "pharmacy",
    "price": 2150.0,
    "originalPrice": null,
    "image": "https://hemlock.co.ke/wp-content/uploads/2024/01/alphagan-brimonidine-tartrate-eye-drop-5ml.jpg",
    "description": "Eye drops used to treat elevated eye pressure.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 142,
    "name": "Aludrox Suspension 180ml",
    "category": "pharmacy",
    "price": 210.0,
    "originalPrice": null,
    "image": "https://medsgo.ph/images/detailed/22/Maalox_Plus_225mg__200mg__25mg__5ml_Suspension_180ml.png",
    "description": "Antacid for relief of acid indigestion and heartburn.",
    "badge": "classic",
    "rating": 4.3
  },
  {
    "id": 143,
    "name": "Alusil Suspension 100ml",
    "category": "pharmacy",
    "price": 190.0,
    "originalPrice": null,
    "image": "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/c2b1508b62fa4c6bb9b6efa7f36bb6be.jpg?dpr=2&format=auto",
    "description": "Soothing liquid for acid reflux and indigestion.",
    "badge": "popular",
    "rating": 4.2
  },
    {
    "id": 144,
    "name": "Amaryl Tablets 1mg 30's",
    "category": "pharmacy",
    "price": 860.0,
    "originalPrice": null,
    "image": "https://dev.spirit.com.kw/cache/large/product/888/95.webp",
    "description": "Oral diabetes medication to control blood sugar levels.",
    "badge": "prescription",
    "rating": 4.4
  },
  {
    "id": 145,
    "name": "Ambroxol Syrup 100ml",
    "category": "pharmacy",
    "price": 230.0,
    "originalPrice": null,
    "image": "https://www.albionbd.com/wp-content/uploads/2021/08/Ambroxol-Syrup.jpg",
    "description": "Syrup to ease cough and loosen mucus.",
    "badge": "popular",
    "rating": 4.3
  },
  {
    "id": 146,
    "name": "Amdipharm Co-Codamol Tablets 8/500mg 100's",
    "category": "pharmacy",
    "price": 650.0,
    "originalPrice": null,
    "image": "https://www.speedsmedical.co.uk/media/catalog/product/cache/1dd494c7ff3a7a2077c06629bcb6f0fc/c/o/co-codamol-8mg-500mg-tablets.jpg",
    "description": "Pain relief tablets containing codeine and paracetamol.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 147,
    "name": "Amlodipine Tablets 5mg 28's",
    "category": "pharmacy",
    "price": 380.0,
    "originalPrice": null,
    "image": "https://medecify.com/storages/2024/10/DF-EEDF-A-BE-F-B-3000x3000.jpeg",
    "description": "Used to treat high blood pressure and chest pain.",
    "badge": "prescription",
    "rating": 4.4
  },
  {
    "id": 148,
    "name": "Amo Ferr Forte Capsules 30's",
    "category": "pharmacy",
    "price": 950.0,
    "originalPrice": null,
    "image": "https://example.com/product70.jpg",
    "description": "Iron and vitamin supplement for anemia.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 149,
    "name": "Amoxicillin Capsules 500mg 21's",
    "category": "pharmacy",
    "price": 430.0,
    "originalPrice": null,
    "image": "https://example.com/product71.jpg",
    "description": "Antibiotic used to treat bacterial infections.",
    "badge": "prescription",
    "rating": 4.3
  },
  {
    "id": 150,
    "name": "Amoxyl Capsules 250mg 100's",
    "category": "pharmacy",
    "price": 1000.0,
    "originalPrice": null,
    "image":"https://www.keelerusa.com/media/catalog/product/cache/163ffabcb209a57f4bc3a08f6d9368f2/a/x/ax13375.jpg",
    "description": "Broad-spectrum penicillin antibiotic capsules.",
    "badge": "classic",
    "rating": 4.4
  },
  {
    "id": 151,
    "name": "Ampiclox Capsules 500mg 100's",
    "category": "pharmacy",
    "price": 980.0,
    "originalPrice": null,
    "image": "https://countrymedicalpharmacy.com/wp-content/uploads/2022/11/ampiclox.png",
    "description": "Antibiotic for various bacterial infections.",
    "badge": "bestseller",
    "rating": 4.5
  },
  {
    "id": 152,
    "name": "Ampiclox Syrup 100ml",
    "category": "pharmacy",
    "price": 260.0,
    "originalPrice": null,
    "image": "https://assetpharmacy.com/wp-content/uploads/2017/09/Ampiclox-250mg-Suspension-100ml-1.jpg",
    "description": "Antibiotic syrup suitable for children.",
    "badge": "recommended",
    "rating": 4.4
  },
  {
    "id": 153,
    "name": "Ampitrexyl Capsules 500mg 100's",
    "category": "pharmacy",
    "price": 850.0,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/71gngaIzBFL._AC_SL1500_.jpg.",
    "description": "Natural antibiotic formula with immune support.",
    "badge": "featured",
    "rating": 4.3
  },
  {
    "id": 154,
    "name": "Ampitrexyl Syrup 120ml",
    "category": "pharmacy",
    "price": 290.0,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/71eiyDP-4rL.jpg",
    "description": "Immune support syrup with natural antibacterial properties.",
    "badge": "popular",
    "rating": 4.2
  },
  {
    "id": 155,
    "name": "Anadin Extra Tablets 16's",
    "category": "pharmacy",
    "price": 460.0,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDQNDC1byzpaPs08GtOeBKPc79CC0SpMuiBw&s",
    "description": "Pain relief tablets for headaches and muscle aches.",
    "badge": "classic",
    "rating": 4.3
  },
  {
    "id": 156,
    "name": "Andolex C Oral Rinse 200ml",
    "category": "pharmacy",
    "price":2500.0,
    "originalPrice": null,
    "image": "https://www.medipoint.co.ke/wp-content/uploads/2024/10/andolex-c-rinse-mouth-wash-200-ml.jpg",
    "description": "Anti-inflammatory mouthwash for oral infections.",
    "badge": "recommended",
    "rating": 4.4
  },
  {
    "id": 157,
    "name": "Andrex Toilet Tissue 2 Ply 4 Pack",
    "category": "personal care",
    "price": 320.0,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/61gnQranltL._UF1000,1000_QL80_.jpg",
    "description": "Soft and strong toilet paper for everyday use.",
    "badge": "bestseller",
    "rating": 4.6
  },
  {
    "id": 158,
    "name": "Andrex Washlets Moist Toilet Tissue 40's",
    "category": "personal care",
    "price": 750.0,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8MwPaX6B4--NQGfiEJ6m45MNNdA-aa9dyKw&s",
    "description": "Flushable moist toilet tissues for gentle cleaning.",
    "badge": "featured",
    "rating": 4.5
  },
  {
    "id": 159,
    "name": "Androcur Tablets 50mg 20's",
    "category": "pharmacy",
    "price": 1600.0,
    "originalPrice": null,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/7/329852063/VK/WH/SV/4289864/androcur-50mg-tablets.jpg",
    "description": "Hormonal treatment tablets used in specific conditions.",
    "badge": "prescription",
    "rating": 4.2
  },
  {
    "id": 160,
    "name": "Anthisan Cream 25g",
    "category": "pharmacy",
    "price": 620.0,
    "originalPrice": null,
    "image": "https://www.pillsorted.com/wp-content/uploads/2023/06/anthisan-bite-and-sting-cream-25g-281656505939.webp",
    "description": "Anti-itch cream for insect bites and stings.",
    "badge": "popular",
    "rating": 4.3
  },
  {
    "id": 161,
    "name": "Carex Antibacterial Hand Gel 50ml",
    "category": "personal care",
    "price": 150.0,
    "originalPrice": null,
    "image": "https://www.carex.co.ke/wp-content/uploads/2019/09/Carex-Hand-Gel-Aloe-Vera-50ml-1.png",
    "description": "Hand sanitizer gel that kills 99.9% of bacteria.",
    "badge": "bestseller",
    "rating": 4.6
  },
  {
    "id": 162,
    "name": "Antinal Capsules 200mg 24's",
    "category": "pharmacy",
    "price": 540.0,
    "originalPrice": null,
    "image": "https://frilab.ch/wp-content/uploads/2019/07/Pack_ANTINAL-gelules.png",
    "description": "Used for the treatment of bacterial gastrointestinal infections.",
    "badge": "prescription",
    "rating": 4.4
  },
  {
    "id": 163,
    "name": "Antinal Suspension 60ml",
    "category": "pharmacy",
    "price": 310.0,
    "originalPrice": null,
    "image": "https://pharmazone.com/cdn/shop/files/23080-ANTINAL-SUSPENSION-60ML_1024x1024.webp?v=1746609113",
    "description": "Oral suspension for children with bacterial diarrhea.",
    "badge": "recommended",
    "rating": 4.5
  },
   {
    "id": 164,
    "name": "Fludex-C Tablets 10's ",
    "category": "cough & flu",
    "price": 310.0,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvKz2DSrhojW5lek6gOAkFcbE5HAiWqZ0lQg&s",
    "description": "Fludex-C Is A Cold And Flu Relief Medication That Helps Alleviate Symptoms Such As Fever, Headache, Nasal Congestion, And Body Aches. It Contains Paracetamol, Chlorpheniramine Maleate, And Vitamin C, Making It Effective For Reducing Inflammation, Relieving Pain, And Supporting Immune Function",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 165,
    "name": "Cetirizine 10mg Zyncet Tablets 10's",
    "category": "allergies",
    "price": 310.0,
    "originalPrice": null,
    "image": "https://www.healthokaypharmacy.com/wp-content/uploads/2024/04/Cetirizine-10mg-Tablets-4x50-Zyncet.jpg",
    "description": "Cetirizine 10mg Tablets offer a reliable solution for those suffering from  fever and other allergies. <It's an effective, non-drowsy antihistamine that provides relief for up to 24 hours. Suitable for both adults and children over 6 years,> it's ideal for daily use. Teva Cetirizine is effective against a range of allergic reactions, including seasonal rhinitis, pet allergies, and various skin allergies like rash and hives.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 166,
    "name": "Glucomet XR 500mg Tablets 28's",
    "category": "diabetes",
    "price": 380.0,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucomet%20XR.png",
    "description": "Glucomet XR 500mg Tablets are an extended-release formulation of Metformin, designed to help manage blood sugar levels in individuals with type 2 diabetes. These tablets provide a gradual release of the active ingredient, allowing for better control of glucose levels throughout the day. They are typically used in conjunction with a balanced diet and regular exercise to improve glycemic control.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 167,
    "name": "Glucerna Powder 400g",
    "category": "diabetes",
    "price": 3000,
    "originalPrice": null,
    "image": "https://www.healthyu.co.ke/wp-content/uploads/2020/03/ABBOTT-NUTRITION-GLUCERNA-T.jpg",
    "description": "Glucerna Powder is a specialized nutritional supplement formulated for people with diabetes. It helps manage blood sugar response and provides balanced nutrition.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 168,
    "name": "Glucobay 100mg Tablets 100's",
    "category": "diabetes",
    "price": 2631.88,
    "originalPrice": null,
    "image": "https://www.rosheta.com/upload/ef2cf2ec14339e722e19cb0f4db5c525ca411f903cc88ac1efc1d020fc421bdc.webp",
    "description": "Glucobay (Acarbose) is an oral diabetes medicine that helps lower blood glucose levels by slowing down the digestion of carbohydrates.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 169,
    "name": "Glucodip 100mg Tablets",
    "category": "diabetes",
    "price": 1368.00,
    "originalPrice": null,
    "image": "https://cdn.osudpotro.com/medicine/1551-1629802181080.webp",
    "description": "Glucodip is an oral antidiabetic medication used to manage blood sugar levels in individuals with type 2 diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 170,
    "name": "Glucomet 500mg Tablets 28's",
    "category": "diabetes",
    "price": 101.65,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucomet%20XR.png",
    "description": "Glucomet 500mg contains Metformin, a first-line treatment for type 2 diabetes that helps improve insulin sensitivity and lower blood glucose levels.",
    "badge": "Prescription",
    "rating": 4.5
  },
  {
    "id": 171,
    "name": "Glucomet 500mg Tablets 56's",
    "category": "diabetes",
    "price": 167.93,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucomet%20Regular.png",
    "description": "Glucomet 500mg (56 tablets) is used to control high blood sugar in type 2 diabetes patients, often combined with diet and exercise.",
    "badge": "Prescription",
    "rating": 4.5
  },
  {
    "id": 172,
    "name": "Glucomet 850mg Tablets 28's",
    "category": "diabetes",
    "price": 280,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucomet%20XR.png",
    "description": "Glucomet 850mg contains Metformin for managing type 2 diabetes. It reduces glucose production in the liver and improves insulin response.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 173,
    "name": "Glucomet N Tablets 28's",
    "category": "diabetes",
    "price": 270.39,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucomet%20N.png",
    "description": "Glucomet N is a diabetes management tablet containing Metformin, used to lower blood sugar levels in type 2 diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 174,
    "name": "Glucomet XR 500mg Tablets 28's",
    "category": "diabetes",
    "price": 264.60,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucomet%20XR.png",
    "description": "Glucomet XR 500mg is an extended-release form of Metformin that provides long-lasting blood sugar control in type 2 diabetes.",
    "badge": "perscription",
    "rating": 4.5
  },
  {
    "id": 175,
    "name": "GlucoNova Blood Glucose Machine",
    "category": "diabetes",
    "price": 3700,
    "originalPrice": null,
    "image": "https://www.comfyscare.com/cdn/shop/products/3_23.jpg?v=1639676179",
    "description": "The GlucoNova Blood Glucose Machine is a reliable glucometer used for home monitoring of blood sugar levels.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 176,
    "name": "GlucoNova Test Strips 50's",
    "category": "diabetes",
    "price": 2530.00,
    "originalPrice": null,
    "image": "https://i0.wp.com/shop.rangechem.co.ke/wp-content/uploads/2024/03/glucanova-dmrckenya-product-1.jpg?fit=570%2C570&ssl=1",
    "description": "GlucoNova Test Strips are designed for use with GlucoNova machines to measure blood sugar levels accurately.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 177,
    "name": "GlucoNova Test Strips 50's + Meter",
    "category": "diabetes",
    "price": 2700.00,
    "originalPrice": null,
    "image": "https://dmmc.co.ke/wp-content/uploads/2023/02/gluconova.jpg",
    "description": "This pack includes GlucoNova Test Strips and a meter for convenient blood glucose testing at home.",
    "badge": "special offer",
    "rating": 4.5
  },
  {
    "id": 178,
    "name": "Glucophage 1000mg Tablets 60's",
    "category": "diabetes",
    "price": 625.25,
    "originalPrice": null,
    "image": "https://5.imimg.com/data5/SELLER/Default/2024/9/451660752/PC/DX/EJ/199520048/glucophage-1000mg-tablet.png",
    "description": "Glucophage 1000mg contains Metformin, used to help lower blood glucose levels in patients with type 2 diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 179,
    "name": "Glucophage 500mg Tablets 90's",
    "category": "diabetes",
    "price": 540.64,
    "originalPrice": null,
    "image": "https://doveypharma.com/public/images/20240801171350_original__media_475.jpg",
    "description": "Glucophage 500mg is a commonly prescribed medication for managing type 2 diabetes, taken to improve glycemic control.",
    "badge": "prescption",
    "rating": 4.5
  },
  {
    "id": 180,
    "name": "Glucophage 850mg Tablets 60's",
    "category": "diabetes",
    "price": 541.66,
    "originalPrice": null,
    "image": "https://dev.spirit.com.kw/storage/product/305/419.webp",
    "description": "Glucophage 850mg helps reduce blood sugar levels by improving the body’s response to insulin.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 181,
    "name": "Glucophage XR 1000mg Tablets 30's",
    "category": "diabetes",
    "price": 902.08,
    "originalPrice": null,
    "image": "https://medisave.happypocket2u.com/public/assets/368/1039-Glucophage-XR-1000mg-Tab.jpg",
    "description": "Glucophage XR 1000mg is an extended-release form of Metformin, providing sustained blood sugar control for type 2 diabetes patients.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 182,
    "name": "Glucophage XR 500mg Tablets 90's",
    "category": "diabetes",
    "price": 819.45,
    "originalPrice": null,
    "image": "https://onehealth.pk/cdn/shop/files/Glucophage_XR_500mg_3x10_Tablets_240x.jpg?v=1741943808",
    "description": "Glucophage XR 500mg provides extended-release Metformin for maintaining blood sugar levels throughout the day.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 183,
    "name": "GlucoPlus Test Strips 50's",
    "category": "diabetes",
    "price": 2790.00,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2rKdrPMlcfMmdKrwZwg1pobhMNC39EYfh7w&s",
    "description": "GlucoPlus Test Strips provide accurate results for monitoring blood sugar levels at home.",
    "badge": "best offer",
    "rating": 4.5
  },
  {
    "id": 184,
    "name": "Glucored Forte Tablets 50's",
    "category": "diabetes",
    "price": 1425.00,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/81FVWN3jjgL.jpg",
    "description": "Glucored Forte is a combination diabetes medicine containing Metformin and Glibenclamide, used to improve blood sugar control.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 185,
    "name": "Glucowell 50mg Tablets 28's",
    "category": "diabetes",
    "price": 2056.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucowell%20Regular.png",
    "description": "Glucowell 50mg Tablets are used to support blood sugar regulation in patients with diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 186,
    "name": "GlucowellMet 50/1000mg Tablets 28's",
    "category": "diabetes",
    "price": 1950.70,
    "originalPrice": null,
    "image": "https://hpa.chebupharma.com/web/image/product.template/18429/image",
    "description": "GlucowellMet 50/1000mg combines two active ingredients to improve glycemic control in type 2 diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 187,
    "name": "GlucowellMet 50/500mg Tablets 30's",
    "category": "diabetes",
    "price": 1442.93,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Glucowell%20Met.png",
    "description": "GlucowellMet 50/500mg is a combination oral medication for the effective treatment of type 2 diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 188,
    "name": "GlucowellMet 50/850mg Tablets 28's",
    "category": "diabetes",
    "price": 2499.96,
    "originalPrice": null,
    "image": "https://doveypharma.com/public/images/20240717090631_original__media_92.jpg",
    "description": "GlucowellMet 50/850mg combines Metformin with another antidiabetic agent to help regulate blood sugar in type 2 diabetes.",
    "badge": "prescription",
    "rating": 4.5
  },
  {
    "id": 189,
    "name": "A2A Spacer with Medium Mask",
    "category": "diagnostics",
    "price": 635,
    "originalPrice": null,
    "image": "https://www.chemist.net/media/catalog/product/cache/bafc858152eb164a42842649141eda27/a/2/a2a_spacer_1.jpg",
    "description": "A2A Spacer with Medium Mask is a device that helps patients use inhalers more effectively, ensuring proper delivery of medication to the lungs.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 190,
    "name": "A2A Spacer with Small Mask",
    "category": "medical devices",
    "price": 1300,
    "originalPrice": null,
    "image": "https://www.medisave.co.uk/cdn/shop/products/a2a-spacer_2_grande.jpg?v=1680572868",
    "description": "A2A Spacer with Small Mask is designed for children and smaller patients to improve inhaler efficiency.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 191,
    "name": "AAAA Energizer ARC InstaTemp Batteries 2's",
    "category": "medical devices",
    "price": 1200,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/718YzomqobL._UF1000,1000_QL80_.jpg",
    "description": "High-performance Energizer ARC InstaTemp batteries, suitable for medical and diagnostic devices.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 192,
    "name": "Accu-Chek Active Meter",
    "category": "medical devices",
    "price": 2350,
    "originalPrice": null,
    "image": "https://www.accu-chek.in/sites/g/files/iut376/f/styles/image_300x400/public/accu-check_active.png?itok=P8uB6Icm",
    "description": "The Accu-Chek Active Meter is a reliable glucometer for monitoring blood glucose levels at home.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 193,
    "name": "Accu-Chek Active Strip + Meter Bundle",
    "category": "medical devices",
    "price": 2500,
    "originalPrice": null,
    "image": "https://images-cdn.ubuy.co.in/66bc1bb77a7e82320218742c-accu-chek-active-blood-glucose-meter-kit.jpg",
    "description": "A convenient bundle including the Accu-Chek Active Meter and test strips for regular blood sugar testing.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 301,
    "name": "A Johnson's Starter Kit - Baby Gift Set",
    "category": "babycare",
    "price": 1339,
    "originalPrice": null,
    "image": "https://images.tokopedia.net/img/cache/700/VqbcmM/2021/7/30/97b9a465-373e-499c-8379-465904abffcd.png",
    "description": "A Johnson's Starter Kit is a baby gift set containing essential Johnson's baby products, ideal for newborn care and gifting.",
    "badge": "offer",
    "rating": 4.5
  },
  {
    "id": 302,
    "name": "A Lemon Water 500ml Bundle - You C-1000 Isotonic Drink",
    "category": "water & beverages",
    "price": 185.00,
    "originalPrice": null,
    "image": "https://cdn.mafrservices.com/sys-master-root/hb4/h53/12456341176350/34554_Main.jpg?im=Resize=480",
    "description": "A refreshing isotonic drink rich in Vitamin C, designed to hydrate and boost immunity.",
    "badge": "tasty",
    "rating": 4.5
  },
  {
    "id": 303,
    "name": "A Nivea Men Re-Boot Giftbox",
    "category": "men personal care",
    "price": 4000,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/81A5wwibjUL._UF894,1000_QL80_.jpg",
    "description": "A Nivea Men Re-Boot Giftbox with grooming essentials, designed for daily freshness and skincare.",
    "badge": "gift",
    "rating": 4.5
  },
  {
    "id": 304,
    "name": "A Nivea Pamper Time Giftbox",
    "category": "women personal care",
    "price": 619.42,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/719kLt-BupL._UF894,1000_QL80_.jpg",
    "description": "Nivea Pamper Time Giftbox contains skincare essentials for relaxation, hydration, and self-care.",
    "badge": "gift",
    "rating": 4.5
  },
  {
    "id": 305,
    "name": "A Nivea Selfie Ready Giftbox",
    "category": "personal-care",
    "price": 5500,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/61v9yOm177S._UF350,350_QL80_.jpg",
    "description": "Nivea Selfie Ready Giftbox includes beauty and skincare products for a glowing, camera-ready look.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 306,
    "name": "ACM Duolys Anti-ageing Sunscreen SPF 50+ Cream 50ml",
    "category": "skincare",
    "price": 2993.00,
    "originalPrice": null,
    "image": "https://media.beautyx.ee/catalog/product/cache/thumbnail/1180x1180/9df78eab33525d08d6e5fb8d27136e95/a/c/acm-duolys-spf50.jpg",
    "description": "ACM Duolys Anti-ageing Sunscreen SPF 50+ Cream protects against UV rays while reducing signs of ageing, leaving skin hydrated and smooth.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 307,
    "name": "ACM Novophane Capsules 60's",
    "category": "skincare",
    "price": 2851.00,
    "originalPrice": null,
    "image": "https://rafpharmacy.com/cdn/shop/files/acm-novophane-capsules-60s_46cddda3-254d-48ba-8d18-62ca02d2af35.webp?v=1747728675",
    "description": "ACM Novophane Capsules support healthy hair and nails with essential vitamins and nutrients.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 308,
    "name": "Acnes Anti-Acne Soap 80g",
    "category": "acne",
    "price": 162,
    "originalPrice": null,
    "image": "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/71/2452413/1.jpg?9500",
    "description": "Acnes Anti-Acne Soap is formulated to gently cleanse the skin, helping to reduce pimples and excess oil.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 309,
    "name": "Acnes Anti-Acne Soap 80g + Acnes Sealing Gel 9g",
    "category": "acne",
    "price": 895,
    "originalPrice": null,
    "image": "https://www.rohto.co.ke/acnes/wp-content/uploads/2022/10/Acne-Treatment-Page.png",
    "description": "A skincare pack that includes Acnes Anti-Acne Soap and Acnes Sealing Gel, ideal for managing acne and improving skin health.",
    "badge": "offer",
    "rating": 4.5
  },
  {
    "id": 310,
    "name": "Acnes C10 15ml",
    "category": "acne",
    "price": 3000,
    "originalPrice": null,
    "image": "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/ACNES_8.jpg",
    "description": "Acnes C10 is a Vitamin C serum designed to brighten skin, reduce dark spots, and improve skin texture.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 311,
    "name": "Acnes Creamy Wash 100g",
    "category": "acne",
    "price": 850,
    "originalPrice": null,
    "image": "https://myphsar.com/storage/product/2022-01-14-61e11af6bada0.png",
    "description": "Acnes Creamy Wash 100g deeply cleanses pores, removes dirt and excess oil while being gentle on acne-prone skin.",
    "badge": "approved",
    "rating": 4.5
  },
  {
    "id": 312,
    "name": "Acnes Creamy Wash 50g",
    "category": "acne",
    "price": 400,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNO6067BWzvBK1lwdTfG7tNZPiCIWJuHtGw&s",
    "description": "Acnes Creamy Wash 50g is a gentle facial cleanser that helps prevent acne by removing impurities and excess sebum.",
    "badge": "approved",
    "rating": 4.5
  },
  {
    "id": 313,
    "name": "Acnes Moisturizing Cream 75g",
    "category": "acne",
    "price": 920,
    "originalPrice": null,
    "image": "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/NIVEA_53.jpg",
    "description": "A combo pack including Acnes Creamy Wash and Acnes Moisturizing Cream for complete skincare.",
    "badge": "approved",
    "rating": 4.5
  },
  {
    "id": 314,
    "name": "Acnes Daily Care Kit",
    "category": "acne",
    "price": 1900,
    "originalPrice": null,
    "image": "https://www.goodlife.co.ke/wp-content/smush-webp/2023/05/1133998-Acnes-3-In-1-Set-Wash-Tone-S-Gel.jpg.webp",
    "description": "Acnes Daily Care Kit includes essential skincare products to help manage acne and maintain clear skin.",
    "badge": "offer",
    "rating": 4.5
  },
  {
    "id": 315,
    "name": "Acnes Moisturising Cream SPF 27 75g",
    "category": "acne",
    "price": 900,
    "originalPrice": null,
    "image": "https://cdn.mafrservices.com/sys-master-root/h01/h52/26675973455902/145253_1.jpg?im=Resize=480",
    "description": "Acnes Moisturising Cream with SPF 27 hydrates the skin while providing sun protection and acne care.",
    "badge": "approved",
    "rating": 4.5
  },
  {
    "id": 316,
    "name": "Acnes Moisturizing Cream / Acnes Vitamin Cleanser",
    "category": "acne",
    "price": 624.36,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/314x1Ku9AML.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    "description": "A skincare pack combining Acnes Moisturizing Cream and Acnes Vitamin Cleanser for acne-prone skin care.",
    "badge": "approved",
    "rating": 4.5
  },
  {
    "id": 317,
    "name": "Acnes Pure White Cream 50g",
    "category": "acne",
    "price": 900.00,
    "originalPrice": null,
    "image": "https://rohto.com.mm/wp-content/uploads/2020/09/Acnes-Pure-White-Cream-50g-edited-1000x720.jpg",
    "description": "Acnes Pure White Cream brightens dull skin and helps reduce acne marks for a clearer complexion.",
    "badge": "approved",
    "rating": 4.5
  },
  {
    "id": 318,
    "name": "Acnes Scar Care 12g",
    "category": "acne",
    "price": 325.58,
    "originalPrice": null,
    "image": "https://medias.watsons.vn/publishing/WTCVN-204517-side-zoom.jpg?version=1751985755",
    "description": "Acnes Scar Care helps fade acne scars and improve skin texture with targeted treatment.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 319,
    "name": "Acnes Sealing Gel 9g",
    "category": "acne",
    "price": 550.83,
    "originalPrice": null,
    "image": "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/ACNES_3.jpg",
    "description": "Acnes Sealing Gel reduces redness, inflammation, and helps dry out pimples effectively.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 320,
    "name": "Acnes Soothing Toner 90ml",
    "category": "acne",
    "price": 670,
    "originalPrice": null,
    "image": "https://www.beautyclick.co.ke/wp-content/uploads/2024/01/NIVEA_50.jpg",
    "description": "Acnes Soothing Toner balances skin tone, reduces excess oil, and calms irritation in acne-prone skin.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 321,
    "name": "Acnes Treatment Set",
    "category": "acne",
    "price": 2000,
    "originalPrice": null,
    "image": "https://faizpharmacy.com/wp-content/uploads/2022/01/acnes-care-kit-2.png",
    "description": "Acnes Treatment Set is a complete package for treating acne and maintaining clear, healthy skin.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 322,
    "name": "Acnes Vitamin Cleanser 50g",
    "category": "acne",
    "price": 550,
    "originalPrice": null,
    "image": "https://www.goodlife.co.ke/wp-content/smush-webp/2023/05/Acnes-Vitamin-Cleanser.png.webp",
    "description": "Acnes Vitamin Cleanser gently cleanses the skin while delivering essential vitamins to support healthy skin.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 323,
    "name": "Acnes Vitamin Cleanser 50g + Acnes Scar Care 12g",
    "category": "acne",
    "price": 1200,
    "originalPrice": null,
    "image": "https://dmmc.co.ke/wp-content/uploads/2024/09/20f113a5-edcf-4c52-bf2b-56346eee1d66-768x511.jpg",
    "description": "A skincare combo that combines Acnes Vitamin Cleanser with Acnes Scar Care for acne-prone skin recovery.",
    "badge": "offer",
    "rating": 4.5
  },
  {
    "id": 401,
    "name": "Abhayrab 0.5ml 1's",
    "category": "vaccines",
    "price": 630.00,
    "originalPrice": null,
    "image": "https://thogpharmacyco.com/cdn/shop/files/abhayrab.jpg?v=1724683908",
    "description": "Abhayrab is a rabies vaccine used for prophylactic and therapeutic purposes to protect against rabies infection.",
    "badge": "essential",
    "rating": 4.8
  },
  {
    "id": 402,
    "name": "Abidec M/Vit Plus Omega 6&9 150ml",
    "category": "supplements",
    "price": 1565.00,
    "originalPrice": null,
    "image": "https://www.meagherspharmacy.ie/cdn/shop/files/abidec-advanced-multivitamin-syrup-150ml-childrens-vitamins-meaghers-pharmacy-16628889518193.jpg?v=1690296852&width=1214",
    "description": "Abidec Multivitamin Plus Omega 6&9 is a supplement designed to support children's growth, immunity, and overall health.",
    "badge": "recommended",
    "rating": 4.6
  },
  {
    "id": 403,
    "name": "Abidec Multi Vitamin Drops 25ml",
    "category": "supplements",
    "price": 1315.50,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/71jFaDpWh5L._UF894,1000_QL80_.jpg",
    "description": "Abidec Multivitamin Drops provide essential vitamins to support healthy growth and development in infants and young children.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 404,
    "name": "Abirapro 250mg Tablets 120's",
    "category": "cancer treatment",
    "price": 35000.00,
    "originalPrice": null,
    "image": "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/dfvd57oweq3db2lkte65.jpg?dpr=2&format=auto",
    "description": "Abirapro is used in the treatment of prostate cancer, helping to block androgen production in cancer cells.",
    "badge": "special order",
    "rating": 4.7
  },
  {
    "id": 405,
    "name": "ABZ 400mg Suspension 10ml",
    "category": "antiparasitic",
    "price": 60,
    "originalPrice": null,
    "image": "https://dmmc.co.ke/wp-content/uploads/2020/04/download_442606955.jpeg",
    "description": "ABZ Suspension is an anti-parasitic treatment used for the management of worm infestations in children and adults.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 406,
    "name": "ABZ 400mg Tablets 1's",
    "category": "antiparasitic",
    "price": 50,
    "originalPrice": null,
    "image": "https://portalpharmacy.ke/image/cache/catalog/ABZ_ALBENDAZOLE_TABLETS__18643_zoom-1100x1100w.jpg",
    "description": "ABZ Tablets are used for the treatment of various parasitic worm infections, providing fast relief.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 407,
    "name": "A-Caine Eye Drops 5ml",
    "category": "eyecare",
    "price": 350,
    "originalPrice": null,
    "image": "https://5.imimg.com/data5/SELLER/Default/2022/6/SO/EB/XE/1774223/a-caine-500x500.jpg",
    "description": "A-Caine Eye Drops are a topical anesthetic used for eye procedures and temporary pain relief.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 408,
    "name": "Acamprosate 333mg Tablets 168's",
    "category": "chronic care",
    "price": 14800,
    "originalPrice": null,
    "image": "https://www.speedsmedical.co.uk/media/catalog/product/cache/1dd494c7ff3a7a2077c06629bcb6f0fc/a/c/acamprosate.jpg",
    "description": "Acamprosate is used to support alcohol dependence treatment by reducing cravings and preventing relapse.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 409,
    "name": "Ace Paracetamol Suppository 125mg 10's",
    "category": "pain relief",
    "price": 400,
    "originalPrice": null,
    "image": "https://jucled.co.ke/wp-content/uploads/2024/12/Ace-Paracetamol-Suppository-125mg-10s.jpg",
    "description": "Paracetamol suppositories provide effective relief for fever and mild to moderate pain, especially in children.",
    "badge": "recommended",
    "rating": 4.6
  },
  {
    "id": 410,
    "name": "Acepar 100/500mg Caplets 10's",
    "category": "pain relief",
    "price": 300,
    "originalPrice": null,
    "image": "https://dawalifesciences.com/wp-content/uploads/2021/05/Acepat-Caplets-New-pack-Dawa-Life-Sciences-scaled.jpg",
    "description": "Acepar Caplets combine paracetamol and caffeine for effective pain relief and to reduce fatigue.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 411,
    "name": "Acepar MR Caplets 10's",
    "category": "pain relief",
    "price": 215.90,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/AceparMR.png",
    "description": "Acepar MR Caplets provide muscle relaxation and pain relief, commonly prescribed for back pain and muscle spasms.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 412,
    "name": "Acepar Sp Tablets 10's",
    "category": "pain relief",
    "price": 400,
    "originalPrice": null,
    "image": "https://dawalifesciences.com/wp-content/uploads/2021/05/Acepar-MR-Caplets.png",
    "description": "Acepar SP Tablets combine pain relief and anti-inflammatory action, ideal for joint and muscle pain.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 413,
    "name": "Acetazolamide 250mg Tablets 112's",
    "category": "chronic care",
    "price": 4000,
    "originalPrice": null,
    "image": "https://www.crescentpharma.com/wp-content/uploads/2016/01/Acetazolamide-250mg-1.png",
    "description": "Acetazolamide is used to treat glaucoma, certain types of seizures, and edema by reducing fluid build-up.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 414,
    "name": "Acinet Injections & Suspensions",
    "category": "antibiotics",
    "price": 1200,
    "originalPrice": null,
    "image": "https://eugiaus.com/wp-content/uploads/Triamcinolone-Acetonide-Injectable-Suspension.jpg",
    "description": "Acinet is a broad-spectrum antibiotic available in multiple dosages and forms including injections and suspensions.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 415,
    "name": "Aclosara MR Tablets 10's",
    "category": "pain relief",
    "price": 415,
    "originalPrice": null,
    "image": "https://5.imimg.com/data5/ANDROID/Default/2020/8/DP/GX/QR/6747031/1598339523493-jpg.jpg",
    "description": "Aclosara MR is used to relieve pain and inflammation, particularly in musculoskeletal conditions.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 416,
    "name": "Aclosara SP Tablets 10's",
    "category": "pain relief",
    "price": 815,
    "originalPrice": null,
    "image": "https://5.imimg.com/data5/BS/FO/YK/ANDROID-6747031/1597313793197-jpg.jpg",
    "description": "Aclosara SP combines anti-inflammatory and analgesic properties for pain management in joint and muscle conditions.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 417,
    "name": "Aclotas SR 200mg Tablets 50's",
    "category": "chronic care",
    "price": 2550,
    "originalPrice": null,
    "image": "https://5.imimg.com/data5/SELLER/Default/2022/4/JU/AQ/ZN/5606004/aceclofenac-sustained-release-tablets-200-mg.jpeg",
    "description": "Aclotas SR is a sustained release medication used in the treatment of arthritis and other chronic pain conditions.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 418,
    "name": "Acriptega Tablets 30's",
    "category": "Specialty medicines - HIV",
    "price": 2750.00,
    "originalPrice": null,
    "image": "https://assets1.drugcarts.com/category/product/Acriptega.jpeg",
    "description": "Acriptega is a once-daily HIV treatment combining three antiretroviral drugs to effectively manage the infection.",
    "badge": "essential",
    "rating": 4.8
  },
  {
    "id": 419,
    "name": "Actal Tums 20's",
    "category": "antacids & digestion",
    "price": 350,
    "originalPrice": null,
    "image": "https://glovida.com/cdn/shop/files/ZAC1001_1.jpg?v=1752335738",
    "description": "Actal Tums provide fast relief from heartburn, acidity, and indigestion symptoms.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 420,
    "name": "Actifed Dry Cough Syrup 100ml",
    "category": "cough & flu",
    "price": 350,
    "originalPrice": null,
    "image": "https://pharmacydirectkenya.com/wp-content/uploads/2019/05/actifed.jpg",
    "description": "Actifed Dry Cough Syrup provides relief from persistent dry coughs and throat irritation.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 421,
    "name": "Actifed Wet Cough and Cold Syrup 100ml",
    "category": "cough & flu",
    "price": 600,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZGNFtDDzq-qnj8dhOeCY7DLry6yAu93X0LQ&s",
    "description": "Actifed Wet Cough Syrup relieves chesty coughs, colds, and congestion symptoms.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 422,
    "name": "Actilosa Capsules 10's",
    "category": "antibiotics",
    "price": 693.00,
    "originalPrice": null,
    "image": "https://static.wixstatic.com/media/5b96e2_6375373b70f0441081e595035f3ce6a0~mv2.jpg/v1/fill/w_480,h_480,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/5b96e2_6375373b70f0441081e595035f3ce6a0~mv2.jpg",
    "description": "Actilosa Capsules are an antibiotic treatment for bacterial infections, prescribed under medical supervision.",
    "badge": null,
    "rating": 4.2
  },
  {
    "id": 423,
    "name": "Actilosa Dry Syrup 30ml",
    "category": "antibiotics",
    "price": 429.00,
    "originalPrice": null,
    "image": "https://tfpharmacyonline.com/wp-content/uploads/2024/12/ACTILOSA-DRY-SYRUP-30ML.jpeg",
    "description": "Actilosa Dry Syrup is a pediatric antibiotic suspension used in the treatment of bacterial infections.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 424,
    "name": "Action Tablets 20's",
    "category": "pain relief",
    "price": 200,
    "originalPrice": null,
    "image": "https://cdn.mafrservices.com/sys-master-root/hab/h33/12457040936990/82235_Main.jpg?im=Resize=480",
    "description": "Action Tablets provide fast relief from fever, headache, and minor body pain.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 425,
    "name": "Activated Charcoal Tablets 100's",
    "category": "antacids & digestion",
    "price": 500.00,
    "originalPrice": null,
    "image": "https://cdn.mafrservices.com/pim-content/KEN/media/product/106908/1726561204/106908_1.jpg",
    "description": "Activated Charcoal Tablets are used to treat indigestion, bloating, and poisoning by absorbing toxins in the gut.",
    "badge": "best seller",
    "rating": 4.5
  },
  {
    "id": 214,
    "name": "Accufast HCG Pregnancy Cassette 1's",
    "category": "diagnostic kits",
    "price": 100.0,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/Accufast%20HCG%20Cassette.png",
    "description": "Cassette format pregnancy test designed to deliver quick and reliable results.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 426,
    "name": "Active Girl Capsules/Tablets 30's",
    "category": "supplements",
    "price": 1058,
    "originalPrice": null,
    "image": "https://dmmc.co.ke/wp-content/uploads/2023/05/active-girl-409x272.jpg",
    "description": "A dietary supplement formulated to support women’s general health and wellness.",
    "badge": null,
    "rating": 4.2
  },
  {
    "id": 427,
    "name": "Actrapid 100iu/ml 10ml Vial",
    "category": "diabetes",
    "price": 600,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjRx7k_KCfxUPK8ADaQrFZ9zHbGvyMqFgtaQ&s",
    "description": "A short-acting insulin used to control blood sugar levels in patients with diabetes mellitus.",
    "badge": "recommended",
    "rating": 4.6
  },
  {
    "id": 428,
    "name": "Acyclovir-Denk 200mg Tablets 25's",
    "category": "antiviral",
    "price": 2500,
    "originalPrice": null,
    "image": "https://www.doveypharma.com/public/images/20240725110738_original__media_275.jpg",
    "description": "Antiviral medication used for the treatment of herpes simplex, shingles, and other viral infections.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 429,
    "name": "Adalat LA 30mg Tablets 30's",
    "category": "hypetension",
    "price": 966,
    "originalPrice": null,
    "image": "https://kuludonline.com/cdn/shop/files/22125.jpg?v=1746708932",
    "description": "Extended-release nifedipine tablets used to manage hypertension and angina pectoris.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 430,
    "name": "Adalat LA 60mg Tablets 30's",
    "category": "hypetension",
    "price": 3500,
    "originalPrice": null,
    "image": "https://hemlock.co.ke/wp-content/uploads/2024/01/Adalat_la_30mg.jpg",
    "description": "Extended-release nifedipine tablets for long-term management of hypertension and angina.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 431,
    "name": "Adalat Retard 20mg Tablets 60's",
    "category": "hypertension",
    "price": 4750,
    "originalPrice": null,
    "image": "https://www.tufarmaciaactual.com/web/image/product.template/211351/image_1024?unique=3542abc",
    "description": "Sustained-release nifedipine tablets for treatment of high blood pressure and chest pain.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 432,
    "name": "Advant 16mg Tabs 14's",
    "category": "hypertension",
    "price": 1200,
    "originalPrice": null,
    "image": "https://dvago-assets.s3.ap-southeast-1.amazonaws.com/ProductsImages/565/04356.webp",
    "description": "Antihypertensive tablets used to manage high blood pressure effectively.",
    "badge": null,
    "rating": 4.2
  },
  {
    "id": 433,
    "name": "Advant 8mg Tablets 14's",
    "category": "hypertension",
    "price": 630,
    "originalPrice": null,
    "image": "https://famedixpharmacy.com/cdn/shop/files/images-_22.jpg?v=1725613226",
    "description": "Lower-dose antihypertensive tablets for management of mild hypertension.",
    "badge": null,
    "rating": 4.1
  },
  {
    "id": 434,
    "name": "Advantec 16/12.5mg Tablets 28's",
    "category": "hypertension",
    "price": 2500,
    "originalPrice": null,
    "image": "https://dvago-assets.s3.ap-southeast-1.amazonaws.com/ProductsImages/565/03736.webp",
    "description": "Combination therapy tablets for high blood pressure management, containing an ARB and diuretic.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 435,
    "name": "Advenza Capsules 30's",
    "category": "supplement",
    "price": 2090.0,
    "originalPrice": null,
    "image": "https://dmmc.co.ke/wp-content/uploads/2024/04/advenza.jpg",
    "description": "Health supplement capsules formulated to support general well-being and vitality.",
    "badge": "recommended",
    "rating": 4.0
  },
  {
    "id": 436,
    "name": "Aerinaze 2.5/120mg Tablets 14's",
    "category": "allergies",
    "price": 1200,
    "originalPrice": null,
    "image": "https://www.binsina.ae/media/catalog/product/7/9/79029_1.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600",
    "description": "A combination antihistamine and decongestant used to treat allergy and sinus symptoms.",
    "badge": "approved",
    "rating": 4.3
  },
  {
    "id": 437,
    "name": "Aerius 5mg Tablets 30's",
    "category": "allergies",
    "price": 3460,
    "originalPrice": null,
    "image": "https://cdn.cs.1worldsync.com/a0/d8/a0d8c968-68a2-4251-ad2a-4cd57317e5f6.jpg",
    "description": "Antihistamine tablets used to relieve symptoms of seasonal and perennial allergic rhinitis.",
    "badge": "recommended",
    "rating": 4.5
  },
  {
    "id": 438,
    "name": "Acular Eye Drops 5ml",
    "category": "eyecare",
    "price": 1900,
    "originalPrice": null,
    "image": "https://pharmacydirectkenya.com/wp-content/uploads/2014/11/Untitled-1.jpg",
    "description": "Acular eye drops 5ml for relief from ocular itching and inflammation.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 439,
    "name": "Acupan Injection 20mg/2ml",
    "category": "pain relief",
    "price": 1450,
    "originalPrice": null,
    "image": "https://www.aversi.ge/uploads/matimg/9932e78349ecbb34d8cbcd6282a5823b.png",
    "description": "Acupan 20mg/2ml injectable solution for pain management.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 440,
    "name": "Acyclovir 400mg Tablets 25's",
    "category": "prescription",
    "price": 2250,
    "originalPrice": null,
    "image": "https://d3ckuu7lxvlwp2.cloudfront.net/products/138416822761f0114098da4product.webp",
    "description": "Acyclovir 400mg antiviral tablets, pack of 25.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 441,
    "name": "Advil Capsules 200mg 24's",
    "category": "prescription",
    "price": 1850,
    "originalPrice": null,
    "image": "https://i5.walmartimages.com/seo/Advil-200-mg-Coated-Tablets-24-ea-Pack-of-2_4184ea3b-20da-4aa8-9f8d-9ac63d674e0d.12e6b2b2337cd0c5fa1292d0db25672a.jpeg",
    "description": "Advil 200mg ibuprofen capsules, pack of 24 for pain and fever relief.",
    "badge": null,
    "rating": 4.7
  },
  {
    "id": 442,
    "name": "Aerovent Inhaler 200 Doses",
    "category": "respiratory",
    "price": 1650.00,
    "originalPrice": null,
    "image": "https://hemlock.co.ke/wp-content/uploads/2024/01/Aerovent-Inhaler-SalbutamolBeclometasone.jpg",
    "description": "Aerovent inhaler with 200 doses for respiratory relief.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 443,
    "name": "Afrin Nasal Spray 15ml",
    "category": "respiratory",
    "price": 780.00,
    "originalPrice": null,
    "image": "https://cdn.shopify.com/s/files/1/1290/8299/products/afrin_nasal_spray.jpg?v=1571317115",
    "description": "Afrin 15ml nasal spray for nasal congestion relief.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 445,
    "name": "Aggrastat Injection 12.5mg/50ml",
    "category": "prescription",
    "price": 3450.00,
    "originalPrice": null,
    "image": "https://www.rosheta.com/upload/fceeaebf8651c3e6df1249c455b938c4e9216744a9a8b774b9a630c3ad57d406.jpg",
    "description": "Aggrastat 12.5mg/50ml injection for use in acute coronary syndrome.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 446,
    "name": "Airflusal Inhaler 60 Doses",
    "category": "respiratory",
    "price": 2800.00,
    "originalPrice": null,
    "image": "https://online-pharmacy4u.co.uk/cdn/shop/products/airflusal-forspiro-sandoz-50-500-mcg-caja-con-1-inhalador-con-60-dosis-rx-rx4_88e7bf82-88d7-48c7-a499-29690d6169e0_480x480@2x.jpg?v=1671109037",
    "description": "Airflusal inhaler with 60 doses for asthma and COPD treatment.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 447,
    "name": "Airtal 100mg Tablets 20's",
    "category": "prescription",
    "price": 1250.00,
    "originalPrice": null,
    "image": "https://smarthealer.pk/wp-content/uploads/2023/12/airtal-100mg.webp",
    "description": "Airtal 100mg tablets, pack of 20, used for pain and inflammation relief.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 448,
    "name": "Albendazole 400mg Tablets 1's",
    "category": "antiparasitic",
    "price": 80.00,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVww8s6MviknDqKf3XXVgKIGHi3ScxjgDz1A&s",
    "description": "Albendazole 400mg single tablet used as an anthelmintic for deworming.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 449,
    "name": "Alcaftadine Eye Drops 5ml",
    "category": "medicine",
    "price": 1600.00,
    "originalPrice": null,
    "image": "https://www.practostatic.com/practopedia-images/v3/res-750/alcaft-eye-drops-5ml_c236df4b-e003-45a6-941c-055e67a306fd.JPG",
    "description": "Alcaftadine ophthalmic solution 5ml for allergy-related eye irritation.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 450,
    "name": "Aldactone 25mg Tablets 20's",
    "category": "prescription",
    "price": 890.00,
    "originalPrice": null,
    "image": "https://kuludonline.com/cdn/shop/files/46816.jpg?v=1746709076",
    "description": "Aldactone 25mg spironolactone tablets, pack of 20, used as a diuretic.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 451,
    "name": "Aldomet 250mg Tablets 100's",
    "category": "medicine",
    "price": 1780.00,
    "originalPrice": null,
    "image": "https://harakameds.com/wp-content/uploads/2023/07/aldomet-methyldopa-tablets.png",
    "description": "Aldomet 250mg methyldopa tablets, pack of 100, used for hypertension.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 452,
    "name": "Alesse Contraceptive Tablets 21's",
    "category": "contraceptives",
    "price": 1200.00,
    "originalPrice": null,
    "image": "https://pharmaserve.com/wp-content/uploads/2021/08/Alesse.png",
    "description": "Alesse oral contraceptive tablets, pack of 21.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 453,
    "name": "Alka-Seltzer Tablets 20's",
    "category": "prescription",
    "price": 560.00,
    "originalPrice": null,
    "image": "https://deliverypharmacyke.com/wp-content/uploads/2020/10/alka-seltzer-original-20s-600x600.jpeg",
    "description": "Alka-Seltzer effervescent tablets, pack of 20, for heartburn and indigestion relief.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 454,
    "name": "Allergex Tablets 30's",
    "category": "allergies",
    "price": 490.00,
    "originalPrice": null,
    "image": "https://city-pharmacy-windhoek.myshopify.com/cdn/shop/files/8db09cfe1a05573118bf1bc2906f3c3a.jpg?v=1701247307",
    "description": "Allergex antihistamine tablets, pack of 20, used for allergy relief.",
    "badge": null,
    "rating": 4.5
  },
  
  {
    "id": 455,
    "name": "Allopurinol 300mg Tablets 30's",
    "category": "medicine",
    "price": 720.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/allopurinol.png",
    "description": "Allopurinol 300mg tablets, pack of 30, used to reduce uric acid levels in gout and kidney stones.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 456,
    "name": "Alphagan Eye Drops 5ml",
    "category": "medicine",
    "price": 1950.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/alphagan.png",
    "description": "Alphagan ophthalmic solution 5ml for reducing intraocular pressure in glaucoma and ocular hypertension.",
    "badge": "recommended",
    "rating": 4.7
  },
  {
    "id": 457,
    "name": "Alphadopa 250mg Tablets 100's",
    "category": "medicine",
    "price": 1620.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/alphadopa.png",
    "description": "Alphadopa 250mg tablets, pack of 100, used for managing high blood pressure (hypertension).",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 458,
    "name": "Alphintern Tablets 30's",
    "category": "medicine",
    "price": 980.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/alphintern.png",
    "description": "Alphintern tablets, pack of 30, anti-inflammatory and anti-edematous enzyme preparation.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 459,
    "name": "Altace 5mg Capsules 28's",
    "category": "medicine",
    "price": 2100.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/altace.png",
    "description": "Altace (ramipril) 5mg capsules, pack of 28, used for hypertension and heart failure management.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 460,
    "name": "Alu Suspension 100ml",
    "category": "medicine",
    "price": 350.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/alu.png",
    "description": "Alu suspension 100ml, an antimalarial used for the treatment of uncomplicated malaria.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 461,
    "name": "Aluvia 200/50mg Tablets 120's",
    "category": "medicine",
    "price": 9800.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/aluvia.png",
    "description": "Aluvia (lopinavir/ritonavir) 200/50mg tablets, pack of 120, used in the treatment of HIV/AIDS.",
    "badge": "recommended",
    "rating": 4.8
  },
  {
    "id": 462,
    "name": "Amaryl 2mg Tablets 30's",
    "category": "diabetes",
    "price": 1750.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amaryl.png",
    "description": "Amaryl 2mg tablets, pack of 30, oral antidiabetic medication for type 2 diabetes management.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 463,
    "name": "Amaryl 3mg Tablets 30's",
    "category": "diabetes",
    "price": 2150.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amaryl3.png",
    "description": "Amaryl 3mg tablets, pack of 30, used for the treatment of type 2 diabetes mellitus by improving insulin sensitivity.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 464,
    "name": "Amaryl 4mg Tablets 30's",
    "category": "diabetes",
    "price": 2490.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amaryl4.png",
    "description": "Amaryl 4mg tablets, pack of 30, oral hypoglycemic drug for managing type 2 diabetes mellitus.",
    "badge": null,
    "rating": 4.7
  },
  {
    "id": 465,
    "name": "Ambroxol Syrup 100ml",
    "category": "medicine",
    "price": 420.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/ambroxol.png",
    "description": "Ambroxol syrup 100ml, a mucolytic agent that helps clear mucus from the respiratory tract in cough and chest congestion.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 466,
    "name": "Ambroxol Tablets 30's",
    "category": "medicine",
    "price": 750.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/ambroxol-tabs.png",
    "description": "Ambroxol tablets, pack of 30, used for respiratory conditions associated with excessive mucus such as bronchitis.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 467,
    "name": "Amclox Capsules 250mg 100's",
    "category": "antibiotics",
    "price": 2350.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amclox.png",
    "description": "Amclox capsules 250mg, pack of 100, a combination antibiotic (ampicillin + cloxacillin) used for bacterial infections.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 468,
    "name": "Amclox Syrup 100ml",
    "category": "antibiotics",
    "price": 540.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amclox-syrup.png",
    "description": "Amclox syrup 100ml, antibiotic suspension for children, effective against bacterial respiratory and skin infections.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 469,
    "name": "Amikin Injection 500mg/2ml",
    "category": "antibiotics",
    "price": 1600.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amikin.png",
    "description": "Amikin injection 500mg/2ml, an aminoglycoside antibiotic used for serious bacterial infections such as septicemia.",
    "badge": "recommended",
    "rating": 4.7
  },
  {
    "id": 470,
    "name": "Amiodarone 200mg Tablets 30's",
    "category": "cardiology",
    "price": 1450.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/amiodarone.png",
    "description": "Amiodarone 200mg tablets, pack of 30, used in the treatment of cardiac arrhythmias and rhythm disorders.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 508,
    "name": "Adidas 3in1 After Sport Shower Gel 250ml",
    "category": "personal care",
    "price": 2260,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/41X1iCpnV5L._SX300_SY300_QL70_FMwebp_.jpg",
    "description": "Adidas 3in1 After Sport shower gel 250ml designed for body, hair, and face cleansing with a refreshing effect.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 509,
    "name": "Adidas 3in1 Sport Energy Shower Gel 250ml",
    "category": "personal care",
    "price": 2630.00,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/81RbAlpaY1L._UF350,350_QL50_.jpg",
    "description": "Adidas 3in1 Sport Energy shower gel 250ml for body, hair, and face, enriched with energizing fragrance.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 510,
    "name": "Adidas Dynamic Pulse Ap Rollon 50ml",
    "category": "personal care",
    "price": 244.00,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/31PQotfNSwS._SX300_SY300_QL70_FMwebp_.jpg",
    "description": "Adidas Dynamic Pulse antiperspirant roll-on 50ml with long-lasting fresh and sporty fragrance.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 511,
    "name": "Adidas Dynamic Pulse Deo Body Spray 150ml",
    "category": "personal care",
    "price": 2810.00,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/61S2PvoDzPL._SY879_.jpg",
    "description": "Adidas Dynamic Pulse deodorant body spray 150ml with invigorating scent for active men.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 512,
    "name": "Adidas Dynamic Pulse edt 100ml",
    "category": "personal care",
    "price": 1589,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/61hHmd7AOYL._UF350,350_QL50_.jpg",
    "description": "Adidas Dynamic Pulse Eau de Toilette 100ml with refreshing citrus and mint notes for everyday use.",
    "badge": "bestseller",
    "rating": 4.6
  },
  {
    "id": 513,
    "name": "Adidas Dynamic Pulse Natural Spray 75ml",
    "category": "personal care",
    "price": 1355.00,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/71BCnYLeFXL._UF894,1000_QL80_.jpg",
    "description": "Adidas Dynamic Pulse Natural Spray 75ml with a light, sporty fragrance for daily freshness.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 514,
    "name": "Adidas Fresh Ap Rollon 50ml",
    "category": "personal care",
    "price": 1000.00,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/71mj5ZxLk8L._UF1000,1000_QL80_.jpg",
    "description": "Adidas Fresh antiperspirant roll-on 50ml with cooling fragrance to keep you dry and fresh all day.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 515,
    "name": "Adidas Get Ready edt 100ml",
    "category": "personal care",
    "price": 1399,
    "originalPrice": 1500,
    "image": "https://fnf.co.ke/wp-content/uploads/Adidas-Get-Ready-EDT-Spray-for-Men-100ml.jpg",
    "description": "Adidas Get Ready Eau de Toilette 100ml with fruity and woody notes designed for energetic personalities.",
    "badge": "bestseller",
    "rating": 4.5
  },
  {
    "id": 516,
    "name": "Adidas Pure Game Natural Spray 75ml",
    "category": "fragrances",
    "price": 2800,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/71W8uAMc-xL._UF894,1000_QL80_.jpg",
    "description": "Adidas Pure Game Natural Spray 75ml with woody and spicy tones designed for everyday confidence.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 517,
    "name": "Adidas Team Force Ap Rollon 50ml",
    "category": "personal care",
    "price": 244.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasteamforceap.png",
    "description": "Adidas Team Force roll-on deodorant 50ml offering fresh, masculine fragrance and long-lasting protection.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 518,
    "name": "Adidas Team Force Deo Body Spray 150ml",
    "category": "personal care",
    "price": 281.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasteamforcespray.png",
    "description": "Adidas Team Force deodorant body spray 150ml with refreshing citrus and woody notes for active men.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 519,
    "name": "Adidas Team Force edt 100ml",
    "category": "fragrances",
    "price": 589.90,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasteamforceedt.png",
    "description": "Adidas Team Force Eau de Toilette 100ml with a vibrant, masculine scent that inspires energy and drive.",
    "badge": "bestseller",
    "rating": 4.6
  },
  {
    "id": 520,
    "name": "Adidas Team Force Natural Spray 75ml",
    "category": "fragrances",
    "price": 355.18,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasteamforcenatural.png",
    "description": "Adidas Team Force Natural Spray 75ml with citrus-woody fragrance, perfect for casual daily wear.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 521,
    "name": "Adidas Victory Edition Deo Body Spray 150ml",
    "category": "personal care",
    "price": 281.00,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasvictoryspray.png",
    "description": "Adidas Victory Edition deodorant body spray 150ml celebrating sport and success with bold fresh notes.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 522,
    "name": "Adidas Victory Edition edt 100ml",
    "category": "fragrances",
    "price": 589.90,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasvictoryedt.png",
    "description": "Adidas Victory Edition Eau de Toilette 100ml with sporty, refreshing fragrance for champions.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 523,
    "name": "Adidas Victory League Deo Body Spray 150ml",
    "category": "personal care",
    "price": 264.79,
    "originalPrice": null,
    "image": "https://cosmos-pharm.com/img/adidasvictoryleaguespray.png",
    "description": "Adidas Victory League deodorant spray 150ml with warm, oriental woody scent for confident style.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 600,
    "name": "Seretide Evohaler 25/50 Mdis 120Doses",
    "category": "respiratory",
    "price": 2312.0,
    "originalPrice": null,
    "image":"https://doveypharma.com/public/images/20240807125443_original__media_435.jpg",
    "description": "Seretide Evohaler 25/50 mcg with 120 doses for effective asthma and COPD management.",
    "badge": "bestseller",
    "rating": 4.6
  },
  {
    "id": 601,
    "name": "Euthyrox 50mcg Tablets 30's",
    "category": "prescription",
    "price": 290.0,
    "originalPrice": 308,
    "image": "https://doveypharma.com/public/images/20240621155252_original__media_274.jpg",
    "description": "Euthyrox 50mcg tablets (30's) for thyroid hormone replacement therapy.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 602,
    "name": "Momate Ointment 15g",
    "category": "skincare",
    "price": 610.0,
    "originalPrice": null,
    "image": "https://pharmacydirectkenya.com/wp-content/uploads/2022/03/momate-ointment.jpg",
    "description": "Momate Ointment 15g with mometasone for relief of skin inflammation and allergies.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 603,
    "name": "Momate Cream 15g",
    "category": "skincare",
    "price": 530.0,
    "originalPrice": null,
    "image": "https://tabletpharmacy.com.pk/cdn/shop/files/MomateCream15g_7f47e573-a5eb-4b49-834f-9b97236bf418_977x.png?v=1720176788",
    "description": "Momate Cream 15g for treating eczema, psoriasis, and allergic skin conditions.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 604,
    "name": "Ampiclox 500mg Capsules 100's",
    "category": "antibiotics",
    "price": 2050.0,
    "originalPrice": null,
    "image": "https://tmeds.pk/wp-content/uploads/misc/19075.jpg",
    "description": "Ampiclox 500mg Capsules 100's – broad-spectrum antibiotic for bacterial infections.",
    "badge": "popular",
    "rating": 4.5
  },
  {
    "id": 605,
    "name": "Etorix 120mg Tablets 20's",
    "category": "pain relief",
    "price": 1530.0,
    "originalPrice": null,
    "image": "https://i.chaldn.com/_mpimage/etorix-tablet-120mg-10-tablets?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D106978&q=low&v=1",
    "description": "Etorix 120mg Tablets 20's for pain and inflammation management in arthritis.",
    "rating": 4.4
  },
  {
    "id": 606,
    "name": "Celebrex 200mg Capsules 10's",
    "category": "pain relief",
    "price": 1150.0,
    "originalPrice": null,
    "image": "https://hemlock.co.ke/wp-content/uploads/2024/01/celebrex-200mg-capsules.jpg",
    "description": "Celebrex 200mg Capsules 10's for relief of osteoarthritis and rheumatoid arthritis pain.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 607,
    "name": "Creon 10,000 IU Capsules 100's",
    "category": "chronic care",
    "price": 5600.0,
    "originalPrice": null,
    "image": "https://thehealthpharmacy.co.uk/wp-content/uploads/2024/11/Photoroom-20241122_190722.webp",
    "description": "Creon 10,000 IU Capsules 100's – pancreatic enzyme replacement therapy.",
    "badge": "bestseller",
    "rating": 4.7
  },
  {
    "id": 608,
    "name": "Apdrops Dx Eye Drops 3ml",
    "category": "eye care",
    "price": 830.0,
    "originalPrice": null,
    "image": "https://www.dawaiwala.com/pharmacy/img/60a4b960150cc.jpg",
    "description": "Apdrops Dx Eye Drops 3ml for relief of eye inflammation and allergy symptoms.",
    "badge": null,
    "rating": 4.3
  },
  {
    "id": 609,
    "name": "Nitrest 10mg Tablets 30's",
    "category": "chronic care",
    "price": 1790.0,
    "originalPrice": null,
    "image": "https://doveypharma.com/public/images/20240718102232_original__media_218.jpg",
    "description": "Nitrest 10mg Tablets 30's – sleep-inducing medicine for insomnia relief.",
    "badge": null,
    "rating": 4.2
  },
  {
    "id": 610,
    "name": "Salamol Cfc Free Inhaler 100Mcg 200Doses",
    "category": "respiratory",
    "price": 720.0,
    "originalPrice": null,
    "image": "https://www.chemist-4-u.com/media/catalog/product/cache/f82c79c06fdfbb9bff4567c21265baf6/n/e/new_project_-_2023-02-01t121035.625.jpg",
    "description": "Salamol CFC Free Inhaler 100mcg with 200 doses for asthma and bronchospasm relief.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 611,
    "name": "Zinnat 500mg Tablets 10's",
    "category": "antibiotics",
    "price": 1690.0,
    "originalPrice": null,
    "image": "https://vitaminqatar.com/cdn/shop/files/ZINNAT500MGTABS10_S_1_800x.jpg?v=1716884225",
    "description": "Zinnat 500mg Tablets 10's – cephalosporin antibiotic for bacterial infections.",
    "badge": "popular",
    "rating": 4.6
  },
  {
    "id": 612,
    "name": "Glimisave M1 Tablets 30's",
    "category": "diabetes",
    "price": 500.0,
    "originalPrice": null,
    "image": "https://images.apollo247.in/pub/media/catalog/product/G/L/GLI0189_1_1.jpg?tr=q-80,f-webp,w-400,dpr-3,c-at_max%201200w",
    "description": "Glimisave M1 Tablets 30's – oral anti-diabetic medicine for type 2 diabetes control.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 613,
    "name": "Exforge 5mg/160mg Tablets 28's",
    "category": "high blood pressure",
    "price": 2390.0,
    "originalPrice": null,
    "image": "https://static.wixstatic.com/media/82e195_1da2c0dd81a649bfbf06774c2bea86b2~mv2.png/v1/fill/w_520,h_447,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/82e195_1da2c0dd81a649bfbf06774c2bea86b2~mv2.png",
    "description": "Exforge 5mg/160mg Tablets 28's for effective management of high blood pressure.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 614,
    "name": "Exforge Hct 5Mg/160Mg/12.5Mg Tablets 28's",
    "category": "hypertension",
    "price": 2390.0,
    "originalPrice": null,
    "image": "https://www.medhhanet.com/upload/product_images/2022101114135mg.jpg",
    "description": "Exforge HCT Tablets combining amlodipine, valsartan, and hydrochlorothiazide for hypertension treatment.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 615,
    "name": "Prednisolone 5mg Tablets 100's",
    "category": "steroid",
    "price": 390.0,
    "originalPrice": null,
    "image": "https://garnetpharmacy.co.ke/wp-content/uploads/PREDNISONE-5MG-TABLETS-100S_DSC0286_ED-600x600.jpg",
    "description": "Prednisolone 5mg Tablets 100's – corticosteroid for inflammation and allergy management.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 616,
    "name": "Augmentin 457mg/5ml Syrup 70ml",
    "category": "antibiotics",
    "price": 1390.0,
    "originalPrice": null,
    "image": "https://kuludonline.com/cdn/shop/files/21179.jpg?v=1746709833&width=480",
    "description": "Augmentin 457mg/5ml Syrup 70ml for bacterial infections in children.",
    "badge": "bestseller",
    "rating": 4.7
  },
  {
    "id": 617,
    "name": "Concor 5mg Tablets 30's",
    "category": "cardiovascular",
    "price": 1150.0,
    "originalPrice": null,
    "image": "https://dev.spirit.com.kw/cache/large/product/2082/128.webp",
    "description": "Concor 5mg Tablets 30's – beta-blocker for managing high blood pressure and heart conditions.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 618,
    "name": "Amlodipine 5mg Tablets 100's",
    "category": "hypertension",
    "price": 390.0,
    "originalPrice": null,
    "image": "https://www.xalmeds.com/cdn/shop/products/5610EBFC-6B96-48E2-AA7E-8891C8B7D70B_1445x.png?v=1665297621",
    "description": "Amlodipine 5mg Tablets 100's – calcium channel blocker for hypertension treatment.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 619,
    "name": "Ciprobay 500mg Tablets 10's",
    "category": "antibiotics",
    "price": 890.0,
    "originalPrice": null,
    "image": "https://kuludonline.com/cdn/shop/files/21080.jpg?v=1746712340&width=480",
    "description": "Ciprobay 500mg Tablets 10's – fluoroquinolone antibiotic for bacterial infections.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 620,
    "name": "Ketoconazole Cream 15g",
    "category": "skincare",
    "price": 390.0,
    "originalPrice": null,
    "image": "https://pharmacydirectkenya.com/wp-content/uploads/2015/02/nizoral.jpg",
    "description": "Ketoconazole Cream 15g – antifungal cream for skin infections like ringworm and athlete’s foot.",
    "badge": null,
    "rating": 4.4
  },
  {
    "id": 621,
    "name": "Ventolin Nebules 2.5mg 20's",
    "category": "respiratory",
    "price": null,
    "originalPrice": null,
    "image": null,
    "description": "Ventolin Nebules 2.5mg 20's for inhalation therapy in asthma and COPD patients.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 622,
    "name": "Mucosolvan 30mg/5ml Syrup 100ml",
    "category": "respiratory",
    "price": 1150.0,
    "originalPrice": null,
    "image": "https://www.binsina.ae/media/catalog/product/m/67107_1.jpg",
    "description": "Mucosolvan 30mg/5ml Syrup 100ml – expectorant for cough relief and mucus clearance.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 623,
    "name": "Zyrtec 10mg Tablets 10's",
    "category": "allergies",
    "price": 490.0,
    "originalPrice": null,
    "image": "https://www.bestamed.com/wp-content/uploads/2022/09/Zyrtec_10mg_20_tabl_Eng.jpg",
    "description": "Zyrtec 10mg Tablets 10's for allergy relief from hay fever, hives, and rhinitis.",
    "badge": "popular",
    "rating": 4.6
  },
  {
    "id": 624,
    "name": "Zyrtec Syrup 100ml",
    "category": "allergies",
    "price": 1050.0,
    "originalPrice": null,
    "image": "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/cropped/yymj5bfdwlv1cddjmkrz.jpg?dpr=2&format=auto",
    "description": "Zyrtec Syrup 100ml – antihistamine syrup for children’s allergy relief.",
    "badge": null,
    "rating": 4.5
  },
  {
    "id": 625,
    "name": "Clexane 40mg Injection",
    "category": "anticoagulant",
    "price": 1190.0,
    "originalPrice": null,
    "image": "https://www.practostatic.com/practopedia-images/v3/res-750/clexane-40mg-pfs-injection-0-4ml_43ad25a0-4de9-4702-bb3b-ab77df3c7857.JPG",
    "description": "Clexane 40mg Injection – anticoagulant for prevention of blood clots and DVT.",
    "badge": null,
    "rating": 4.7
  },
  {
    "id": 626,
    "name": "Clexane 60mg Injection",
    "category": "anticoagulant",
    "price": 1490.0,
    "originalPrice": null,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuUlH8sFTrP92RZTDXseGA8jRZRT_q9gCHUQ&s",
    "description": "Clexane 60mg Injection – anticoagulant for prevention and treatment of thromboembolic disorders.",
    "badge": null,
    "rating": 4.7
  },
  {
    "id": 627,
    "name": "Clexane 80mg Injection",
    "category": "anticoagulant",
    "price": 1790.0,
    "originalPrice": null,
    "image": "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/cropped/jsuj2rxon8s2ppvvd9hq.jpg",
    "description": "Clexane 80mg Injection – low molecular weight heparin for clot prevention and treatment.",
    "badge": null,
    "rating": 4.7
  },
  {
    "id": 628,
    "name": "Clexane 20mg Injection",
    "category": "anticoagulant",
    "price": 890.0,
    "originalPrice": null,
    "image": "https://m.media-amazon.com/images/I/61LVDiGkWcL.jpg",
    "description": "Clexane 20mg Injection – anticoagulant used for clot prevention in high-risk patients.",
    "badge": null,
    "rating": 4.6
  },
  {
    "id": 629,
    "name": "Lyrica 75mg Capsules 56's",
    "category": "neurology",
    "price": 3850.0,
    "originalPrice": null,
    "image": "https://www.myhealthshop.ch/media/d9/1b/9d/1649762226/2928953_PICFRONT3D_F.jpg",
    "description": "Lyrica 75mg Capsules 56's – for neuropathic pain, fibromyalgia, and generalized anxiety disorder.",
    "badge": "bestseller",
    "rating": 4.8
  },
  {
  "id": 630,
  "name": "Lyrica 150mg Capsules 56's",
  "category": "neurology",
  "price": 6450.0,
  "originalPrice": null,
  "image": "https://5.imimg.com/data5/SELLER/Default/2024/12/475612862/YL/GW/DO/229364765/lyrica-150-mg-tablet.jpg",
  "description": "Lyrica 150mg Capsules 56's – for neuropathic pain, fibromyalgia, and generalized anxiety disorder.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 631,
  "name": "Lyrica 300mg Capsules 56's",
  "category": "neurology",
  "price": 10500.0,
  "originalPrice": null,
  "image": "https://www.pharmagroupe.be/resize/600x600/media/finish/img/normal/88/2159192-lyrica-300mg-caps-durs-56-x-300mg.jpg",
  "description": "Lyrica 300mg Capsules 56's – treatment for neuropathic pain, epilepsy, and anxiety disorders.",
  "badge": null,
  "rating": 4.9
},
{
  "id": 632,
  "name": "Gabapentin 300mg Capsules 100's",
  "category": "neurology",
  "price": 3250.0,
  "originalPrice": null,
  "image": "https://medecify.com/storages/2025/04/C-F-CC-A-AF-B-C-EEAB-A-C-3000x3145.jpeg",
  "description": "Gabapentin 300mg Capsules 100's – used to treat seizures and neuropathic pain.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 633,
  "name": "Gabapentin 400mg Capsules 100's",
  "category": "neurology",
  "price": 3650.0,
  "originalPrice": null,
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMdZTnX0GjfaO4ByG1t_d4CIFFC8N7H1M2Jw&s",
  "description": "Gabapentin 400mg Capsules 100's – treatment for epilepsy and nerve pain.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 634,
  "name": "Gabapentin 600mg Tablets 100's",
  "category": "neurology",
  "price": 4200.0,
  "originalPrice": null,
  "image": "https://www.dockpharmacy.com/wp-content/uploads/2018/07/Gabapentin-600mg-Tablets-100-Tablets.jpg",
  "description": "Gabapentin 600mg Tablets 100's – for neuropathic pain and seizure disorders.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 635,
  "name": "Gabapentin 800mg Tablets 100's",
  "category": "neurology",
  "price": 4800.0,
  "originalPrice": null,
  "image": "https://www.camberpharma.com/wp-content/uploads/2021/11/Gabapentin_800mg_100ct.jpg",
  "description": "Gabapentin 800mg Tablets 100's – high strength treatment for epilepsy and nerve pain.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 636,
  "name": "Carbamazepine 200mg Tablets 100's",
  "category": "neurology",
  "price": 1850.0,
  "originalPrice": null,
  "image": "https://cdn.shopify.com/s/files/1/0996/0350/files/Carbamazepine-200mg-Tablets-100-Count.jpg?v=1707058691",
  "description": "Carbamazepine 200mg Tablets 100's – anticonvulsant used for epilepsy, trigeminal neuralgia, and bipolar disorder.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 637,
  "name": "Carbamazepine 400mg Tablets 100's",
  "category": "neurology",
  "price": 2450.0,
  "originalPrice": null,
  "image": "https://5.imimg.com/data5/SELLER/Default/2025/2/488577328/JQ/UA/AZ/238459043/400-mg-carbamazepine-controlled-release-tablets.jpg",
  "description": "Carbamazepine 400mg Tablets 100's – extended release anticonvulsant and mood stabilizer.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 638,
  "name": "Lamotrigine 25mg Tablets 30's",
  "category": "neurology",
  "price": 950.0,
  "originalPrice": null,
  "image": "https://uitccommerce-media.b-cdn.net/products/51045.webp",
  "description": "Lamotrigine 25mg Tablets 30's – anticonvulsant for epilepsy and bipolar disorder.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 639,
  "name": "Lamotrigine 100mg Tablets 30's",
  "category": "neurology",
  "price": 1850.0,
  "originalPrice": null,
  "image": "https://onehealth.pk/cdn/shop/files/Lamictal_100mg_30_Tablets_1000x.jpg?v=1742289333",
  "description": "Lamotrigine 100mg Tablets 30's – treatment for seizures and mood stabilization.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 640,
  "name": "Topiramate 25mg Tablets 60's",
  "category": "neurology",
  "price": 1450.0,
  "originalPrice": null,
  "image": "https://www.wellcareonline.com/cdn/shop/files/topamax-25mg-tablets-60s-1.jpg?v=1755293141",
  "description": "Topiramate 25mg Tablets 60's – anticonvulsant also used for migraine prevention.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 641,
  "name": "Topiramate 100mg Tablets 60's",
  "category": "neurology",
  "price": 3250.0,
  "originalPrice": null,
  "image": "https://www.drugs.com/pro/images/546103e1-ea6e-466b-b0de-b1ff8c494512/100%20mg-60s.jpg",
  "description": "Topiramate 100mg Tablets 60's – treatment for epilepsy and chronic migraines.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 642,
  "name": "Valproate Sodium 200mg Tablets 100's",
  "category": "neurology",
  "price": 2450.0,
  "originalPrice": null,
  "image": "https://c8.alamy.com/comp/J44B7X/box-of-100-200mg-tablets-of-sodium-valproate-wockhardt-products-gastro-J44B7X.jpg",
  "description": "Valproate Sodium 200mg Tablets 100's – used to manage epilepsy, migraines, and bipolar disorder.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 643,
  "name": "Valproate Sodium 500mg Tablets 100's",
  "category": "neurology",
  "price": 4650.0,
  "originalPrice": null,
  "image": "https://yebihealth.co.tz/assets/media/images/W7YDVM_1693211119.jpg",
  "description": "Valproate Sodium 500mg Tablets 100's – high dose treatment for epilepsy and mood disorders.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 644,
  "name": "Phenytoin 100mg Capsules 100's",
  "category": "neurology",
  "price": 1950.0,
  "originalPrice": null,
  "image": "https://sahar.ph/wp-content/uploads/2022/02/DSC_0475-1-1.jpg.webp",
  "description": "Phenytoin 100mg Capsules 100's – anticonvulsant used to control seizures.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 645,
  "name": "Clobazam 10mg Tablets 30's",
  "category": "neurology",
  "price": 2250.0,
  "originalPrice": null,
  "image": "https://www.speedsmedical.co.uk/media/catalog/product/cache/1dd494c7ff3a7a2077c06629bcb6f0fc/d/i/dijedvtxkaar_0k.jpg",
  "description": "Clobazam 10mg Tablets 30's – benzodiazepine used for epilepsy and anxiety relief.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 646,
  "name": "Levetiracetam 250mg Tablets 60's",
  "category": "neurology",
  "price": 2950.0,
  "originalPrice": null,
  "image": "https://www.dockpharmacy.com/wp-content/uploads/2018/07/Levetiracetam-250mg-Tablets-60-Tablets-1200x675-cropped.jpg",
  "description": "Levetiracetam 250mg Tablets 60's – broad spectrum anticonvulsant for epilepsy.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 647,
  "name": "Levetiracetam 500mg Tablets 60's",
  "category": "neurology",
  "price": 4650.0,
  "originalPrice": null,
  "image": "https://st-b.medsgo.ph/images/detailed/22/fNpcRxS6MTAquF3WmG1634640355.jpg",
  "description": "Levetiracetam 500mg Tablets 60's – effective in partial and generalized seizures.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 648,
  "name": "Levetiracetam 1000mg Tablets 30's",
  "category": "neurology",
  "price": 4850.0,
  "originalPrice": null,
  "image": "https://tajlifesciences.com/wp-content/uploads/Levetiracetam_1000mg_tablets_GMP_approved-scaled.jpg",
  "description": "Levetiracetam 1000mg Tablets 30's – high strength for seizure management.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 649,
  "name": "Primidone 250mg Tablets 100's",
  "category": "neurology",
  "price": 2450.0,
  "originalPrice": null,
  "image": "https://cdn.petcarerx.com/img/PrdImg/408x408/10697_001_xl.jpg",
  "description": "Primidone 250mg Tablets 100's – used in epilepsy and essential tremors.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 650,
  "name": "Zonisamide 100mg Capsules 56's",
  "category": "neurology",
  "price": 3950.0,
  "originalPrice": null,
  "image": "https://www.dockpharmacy.com/wp-content/uploads/2018/07/Zonisamide-100mg-Capsules-56-Capsules-1200x900-cropped.jpg",
  "description": "Zonisamide 100mg Capsules 60's – anticonvulsant used to treat partial seizures in epilepsy.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 651,
  "name": "Ethosuximide 250mg Capsules 100's",
  "category": "neurology",
  "price": 5650.0,
  "originalPrice": null,
  "image": "https://odanlab.com/wp-content/uploads/2024/08/Ethosuximide-700x1242.jpg",
  "description": "Ethosuximide 250mg Capsules 100's – effective treatment for absence seizures.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 652,
  "name": "Clonazepam 0.5mg Tablets 30's",
  "category": "neurology",
  "price": 1450.0,
  "originalPrice": null,
  "image": "https://khasmart.pk/wp-content/uploads/2023/09/Clupam-0.5.jpg",
  "description": "Clonazepam 0.5mg Tablets 30's – benzodiazepine used for epilepsy, panic disorder, and anxiety.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 653,
  "name": "Clonazepam 2mg Tablets 30's",
  "category": "neurology",
  "price": 2250.0,
  "originalPrice": null,
  "image": "https://medicalstore.com.pk/wp-content/uploads/2019/02/Medicalstore.com_.pk-Rivotril-30-tab-2mg.jpg",
  "description": "Clonazepam 2mg Tablets 30's – higher dose benzodiazepine for seizures and anxiety management.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 654,
  "name": "Phenobarbital 30mg Tablets 100's",
  "category": "neurology",
  "price": 1950.0,
  "originalPrice": null,
  "image": "https://harakameds.com/wp-content/uploads/2021/04/Untitled-14.jpg",
  "description": "Phenobarbital 30mg Tablets 100's – barbiturate used in epilepsy and seizure control.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 655,
  "name": "Phenobarbital 100mg Tablets 100's",
  "category": "neurology",
  "price": 2450.0,
  "originalPrice": null,
  "image": "https://ibnhayyanpharma.com/wp-content/uploads/2019/09/PHENOBARBITAL100-en.jpg",
  "description": "Phenobarbital 100mg Tablets 100's – sedative and anticonvulsant for seizure disorders.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 656,
  "name": "Tiagabine 12mg Tablets 60's",
  "category": "neurology",
  "price": 4250.0,
  "originalPrice": null,
  "image": "https://m.media-amazon.com/images/I/41etaivvbYL.jpg",
  "description": "Tiagabine 12mg Tablets 60's – adjunct therapy for partial seizures in epilepsy.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 657,
  "name": "Vigabatrin 500mg Tablets 100's",
  "category": "neurology",
  "price": 7550.0,
  "originalPrice": null,
  "image": "https://doveypharma.com/public/images/20240725115734_original__media_99.jpg",
  "description": "Vigabatrin 500mg Tablets 100's – for epilepsy management, especially infantile spasms and refractory seizures.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 658,
  "name": "Perampanel 4mg Tablets 30's",
  "category": "neurology",
  "price": 8850.0,
  "originalPrice": null,
  "image": "https://www.practostatic.com/practopedia-images/v3/res-750/fycompa-4mg-tablet-14-s_64c620bf-eb9a-48cb-b14c-e361232a0f6b.JPG",
  "description": "Perampanel 4mg Tablets 30's – treatment for partial-onset and generalized tonic-clonic seizures.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 659,
  "name": "Perampanel 8mg Tablets 28's",
  "category": "neurology",
  "price": 12500.0,
  "originalPrice": null,
  "image": "https://www.gm-global.in/wp-content/uploads/2019/02/Fycompa-8mg-1.jpg",
  "description": "Perampanel 8mg Tablets 30's – higher dose anticonvulsant for difficult-to-control seizures.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 660,
  "name": "Perampanel 12mg Tablets 30's",
  "category": "neurology",
  "price": 15800.0,
  "originalPrice": null,
  "image":"https://hub.vidal.fr/files/uploads/industrie/docs/document_1253.png",
  "description": "Perampanel 12mg Tablets 30's – adjunctive therapy for treatment-resistant seizures.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 661,
  "name": "Rufinamide 200mg Tablets 60's",
  "category": "neurology",
  "price": 13250.0,
  "originalPrice": null,
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbdQN_yxIxmr4395HjCB6aKJQJb_rOJPHTA4klB-Kta5QTpPzsHnyiWdpKWBdKQErYtTM",
  "description": "Rufinamide 200mg Tablets 60's – for Lennox–Gastaut syndrome and refractory epilepsy.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 662,
  "name": "Rufinamide 400mg Tablets 60's",
  "category": "neurology",
  "price": 17900.0,
  "originalPrice": null,
  "image": "https://www.grxstatic.com/d4fuqqd5l3dbz/products/Package_26219.JPG",
  "description": "Rufinamide 400mg Tablets 60's – high-dose therapy for severe epilepsy syndromes.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 663,
  "name": "Cenobamate 100mg Tablets 30's",
  "category": "neurology",
  "price": 24600.0,
  "originalPrice": null,
  "image": "https://imgcdn.mckesson.com/CumulusWeb/Images/Original_Image/1251707_df.jpg",
  "description": "Cenobamate 100mg Tablets 30's – newly approved anticonvulsant for partial-onset seizures.",
  "badge": "new",
  "rating": 4.8
},
{
  "id": 664,
  "name": "Cenobamate 200mg Tablets 30's",
  "category": "neurology",
  "price": 35800.0,
  "originalPrice": null,
  "image": "https://cdn.koreabiomed.com/news/photo/202212/15260_16040_3835.jpg",
  "description": "Cenobamate 200mg Tablets 30's – advanced treatment for refractory epilepsy.",
  "badge": "new",
  "rating": 4.9
},
{
  "id": 665,
  "name": "Brivaracetam 50mg Tablets 56's",
  "category": "neurology",
  "price": 16900.0,
  "originalPrice": null,
  "image": "https://m2.alhabibpharmacy.net/media/catalog/product/N/e/New_image_6090091618_0.jpg",
  "description": "Brivaracetam 50mg Tablets 56's – next-generation anticonvulsant for partial-onset seizures.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 666,
  "name": "Brivaracetam 100mg Tablets 56's",
  "category": "neurology",
  "price": 21900.0,
  "originalPrice": null,
  "image": "https://cdn.shop-apotheke.com/images/D12/482/613/D12482613-p10.jpg",
  "description": "Brivaracetam 100mg Tablets 56's – effective seizure control with fewer side effects.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 667,
  "name": "Clobazam 10mg Tablets 30's",
  "category": "neurology",
  "price": 3450.0,
  "originalPrice": null,
  "image": "https://www.speedsmedical.co.uk/media/catalog/product/cache/1dd494c7ff3a7a2077c06629bcb6f0fc/d/i/dijedvtxkaar_0k.jpg",
  "description": "Clobazam 10mg Tablets 30's – benzodiazepine for epilepsy, anxiety, and seizure disorders.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 668,
  "name": "Clobazam 20mg Tablets 30's",
  "category": "neurology",
  "price": 4650.0,
  "originalPrice": null,
  "image": "https://www.zentiva.co.uk/-/media/images/zentivacom/zentiva-co-uk/products/vam/clobazam-20mg-3.jpg?h=331&la=en-GB&w=500&hash=00B2F1F925C7FAFA85A9CEDF6CF01F20C7D048DF",
  "description": "Clobazam 20mg Tablets 30's – higher dose benzodiazepine for refractory seizures.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 669,
  "name": "Topiramate 25mg Tablets 60's",
  "category": "neurology",
  "price": 2650.0,
  "originalPrice": null,
  "image": null,
  "description": "Topiramate 25mg Tablets 60's – broad-spectrum anticonvulsant and migraine preventive.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 670,
  "name": "Topiramate 50mg Tablets 60's",
  "category": "neurology",
  "price": 3250.0,
  "originalPrice": null,
  "image": "https://www.wellcareonline.com/cdn/shop/files/topamax-25mg-tablets-60s-1.jpg?v=1755293141",
  "description": "Topiramate 50mg Tablets 60's – used for epilepsy, migraine prevention, and weight management.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 671,
  "name": "Topiramate 100mg Tablets 60's",
  "category": "neurology",
  "price": 4650.0,
  "originalPrice": null,
  "image": "https://lemon.sa/image/catalog/pharmacy/products/update-2024/TOPAMAX%20100MG%20TAB%2060_S.jpg",
  "description": "Topiramate 100mg Tablets 60's – high-dose therapy for epilepsy and migraine control.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 672,
  "name": "Primidone 250mg Tablets 100's",
  "category": "neurology",
  "price": 2950.0,
  "originalPrice": null,
  "image":"https://cdn.petcarerx.com/img/PrdImg/408x408/10697_001_xl.jpg",
  "description": "Primidone 250mg Tablets 100's – anticonvulsant used for epilepsy and essential tremor.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 673,
  "name": "Gabapentin 100mg Capsules 90's",
  "category": "neurology",
  "price": 2250.0,
  "originalPrice": null,
  "image": "https://www.bbukltd.com/wp-content/uploads/2015/08/Gabapentin-100mg-caps-100s-2-Copy.jpg",
  "description": "Gabapentin 100mg Capsules 90's – treatment for neuropathic pain and partial seizures.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 674,
  "name": "Gabapentin 300mg Capsules 100's",
  "category": "neurology",
  "price": 3450.0,
  "originalPrice": null,
  "image": "https://medecify.com/storages/2025/04/C-F-CC-A-AF-B-C-EEAB-A-C-3000x3145.jpeg",
  "description": "Gabapentin 300mg Capsules 90's – used for epilepsy and nerve pain management.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 675,
  "name": "Gabapentin 600mg Tablets 100's",
  "category": "neurology",
  "price": 4850.0,
  "originalPrice": null,
  "image": "https://www.camberpharma.com/wp-content/uploads/2021/11/Gabapentin_600mg_100ct.jpg",
  "description": "Gabapentin 600mg Tablets 90's – effective for seizures and diabetic neuropathy.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 676,
  "name": "Gabapentin 800mg Tablets 100's",
  "category": "neurology",
  "price": 5650.0,
  "originalPrice": null,
  "image": "https://rx.pawsomepet.co/wp-content/uploads/2024/06/Gabapentin800mg.jpeg",
  "description": "Gabapentin 800mg Tablets 90's – high-dose therapy for nerve pain and epilepsy.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 677,
  "name": "Pregabalin 25mg Capsules 56's",
  "category": "neurology",
  "price": 2950.0,
  "originalPrice": null,
  "image": "https://cdn.shopify.com/s/files/1/0012/8440/7394/files/lyrica-25mg-capsules-pregabalin-viatris-59560027619692.jpg?v=1734723603",
  "description": "Pregabalin 25mg Capsules 56's – treatment for neuropathic pain, fibromyalgia, and seizures.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 678,
  "name": "Pregabalin 50mg Capsules 56's",
  "category": "neurology",
  "price": 3450.0,
  "originalPrice": null,
  "image": "https://st-b.medsgo.ph/images/detailed/39/LYRICA_Pregabalin_50mg_Capsule_1's_lbcb-n3.png",
  "description": "Pregabalin 50mg Capsules 56's – for epilepsy, anxiety, and diabetic neuropathy.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 679,
  "name": "Pregabalin 100mg Capsules 90's",
  "category": "neurology",
  "price": 5650.0,
  "originalPrice": null,
  "image":"https://imgcdn.mckesson.com/CumulusWeb/Images/Item_Detail/1145762_df.jpg" ,
  "description": "Pregabalin 100mg Capsules 56's – effective therapy for seizures and nerve-related pain.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 680,
  "name": "Pregabalin 150mg Capsules 56's",
  "category": "neurology",
  "price": 5650.0,
  "originalPrice": null,
  "image": "https://www.rbc-mdc.tech/cdn/shop/products/17_14e2e889-f567-4ac5-8551-0de50ef82064_1024x1024@2x.png?v=1667457225",
  "description": "Pregabalin 150mg Capsules 56's – for epilepsy, fibromyalgia, and chronic pain relief.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 681,
  "name": "Pregabalin 300mg Capsules 56's",
  "category": "neurology",
  "price": 7850.0,
  "originalPrice": null,
  "image": "https://img3.exportersindia.com/product_images/bc-full/2020/2/4941639/pregabalin-milpharm-300-mg-capsules-1582623898-5313605.jpeg",
  "description": "Pregabalin 300mg Capsules 56's – maximum-dose therapy for severe neuropathic pain and seizures.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 682,
  "name": "Valproic Acid 200mg Tablets 100's",
  "category": "neurology",
  "price": 2650.0,
  "originalPrice": null,
  "image": "https://www.pharmasource.in/media/catalog/product/cache/f1bf7525e6c7279015b761b1c3e95d05/a/c/acsf2475_1.jpg?auto=webp&format=pjpg&width=840&height=375&fit=cover",
  "description": "Valproic Acid 200mg Tablets 100's – treatment for epilepsy, bipolar disorder, and migraines.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 683,
  "name": "Valproic Acid 500mg Tablets 100's",
  "category": "neurology",
  "price": 4650.0,
  "originalPrice": null,
  "image": "https://5.imimg.com/data5/SELLER/Default/2023/10/352660188/JQ/LP/HK/180352713/sodium-valproate-valproic-acid-tablet.jpg",
  "description": "Valproic Acid 500mg Tablets 100's – broad-spectrum anticonvulsant for seizure control.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 684,
  "name": "Divalproex 250mg Tablets 100's",
  "category": "neurology",
  "price": 3850.0,
  "originalPrice": null,
  "image": "https://imgcdn.mckesson.com/CumulusWeb/Images/Original_Image/1031051_df.jpg",
  "description": "Divalproex 250mg Tablets 100's – for epilepsy, mood stabilization, and migraine prevention.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 685,
  "name": "Divalproex 500mg Tablets 100's",
  "category": "neurology",
  "price": 5850.0,
  "originalPrice": null,
  "image": "https://imgcdn.mckesson.com/CumulusWeb/Images/Original_Image/1145929_df.jpg",
  "description": "Divalproex 500mg Tablets 100's – high-dose therapy for seizure disorders and bipolar disorder.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 686,
  "name": "Lamotrigine 25mg Tablets 56's",
  "category": "neurology",
  "price": 2350.0,
  "originalPrice": null,
  "image": "https://medecify.com/storages/2025/05/CEFD-C-ED-A-E-D-A-B-EE-F-3000x3180.jpeg",
  "description": "Lamotrigine 25mg Tablets 56's – starter dose anticonvulsant for epilepsy and bipolar disorder.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 687,
  "name": "Lamotrigine 50mg Tablets 56's",
  "category": "neurology",
  "price": 3250.0,
  "originalPrice": null,
  "image": "https://relonchem.com/cdn/shop/files/Lamotrigine50g.png?v=1710253815",
  "description": "Lamotrigine 50mg Tablets 56's – treatment for epilepsy, mood disorders, and depression.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 688,
  "name": "Lamotrigine 100mg Tablets 56's",
  "category": "neurology",
  "price": 4450.0,
  "originalPrice": null,
  "image": "https://www.speedsmedical.co.uk/media/catalog/product/cache/1dd494c7ff3a7a2077c06629bcb6f0fc/9/8/987e660c-ef79-476b-b528-a9a49c9a1d0e_500x500.jpg",
  "description": "Lamotrigine 100mg Tablets 56's – used for seizures, mood stabilization, and depression.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 689,
  "name": "Lamotrigine 200mg Tablets 56's",
  "category": "neurology",
  "price": 6650.0,
  "originalPrice": null,
  "image": "https://relonchem.com/cdn/shop/files/Lamotrigine200g.png?v=1710253583",
  "description": "Lamotrigine 200mg Tablets 56's – high-dose anticonvulsant and mood stabilizer.",
  "badge": null,
  "rating": 4.8
},
{
  "id": 690,
  "name": "Maclar 500mg Tablets 14's",
  "category": "antibiotics",
  "price": 1645.0,
  "originalPrice": null,
  "image": "https://ik.imagekit.io/wlfr/wellness/images/products/319253-1.jpg/tr:w-3840,c-at_max,cm-pad_resize,ar-1210-700,pr-true,f-auto,q-70,l-image,i-Wellness_logo_BDwqbQao9.png,lfo-bottom_right,w-200,h-90,c-at_least,cm-pad_resize,l-end",
  "description": "Maclar 500mg Tablets 14's – antibiotic used for bacterial infections.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 691,
  "name": "Maclar 250mg Tablets 14's",
  "category": "antibiotics",
  "price": 995.0,
  "originalPrice": null,
  "image": "https://www.practostatic.com/practopedia-images/v3/res-750/maclar-250mg-tablet-10-s_6ac5fb7e-ae3e-410d-884e-6db0e721b21a.JPG",
  "description": "Maclar 250mg Tablets 14's – effective antibiotic for bacterial infections.",
  "badge": null,
  "rating": 4.3
},
{
  "id": 692,
  "name": "Maalox Plus Suspension 200ml",
  "category": "gastrointestinal",
  "price": 715.0,
  "originalPrice": null,
  "image": "https://tfpharmacyonline.com/wp-content/uploads/2023/08/d0d09758-be38-4ec7-9854-49733229e328.png.webp",
  "description": "Maalox Plus Suspension 200ml – antacid and anti-gas for indigestion and heartburn relief.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 693,
  "name": "Maalox Suspension 180ml",
  "category": "gastrointestinal",
  "price": 680.0,
  "originalPrice": null,
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIzFjI-j_1ivmX64Rf7-6XhSWT5T4HlAMsUg&s",
  "description": "Maalox Suspension 180ml – provides relief from heartburn and indigestion.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 694,
  "name": "Maalox Suspension 200ml",
  "category": "gastrointestinal",
  "price": 740.0,
  "originalPrice": null,
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrA2-xxgiYqERibaOYsWAOGgANbd72CRRrjw&s",
  "description": "Maalox Suspension 200ml – liquid antacid to relieve acid reflux and stomach upset.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 695,
  "name": "Magnesium Trisilicate Tabs 100's",
  "category": "gastrointestinal",
  "price": 495.0,
  "originalPrice": null,
  "image": "https://5.imimg.com/data5/IB/LT/UO/SELLER-7201009/2d7a2189-500x500.JPG",
  "description": "Magnesium Trisilicate Tabs 100's – antacid tablets to neutralize stomach acid.",
  "badge": null,
  "rating": 4.3
},
{
  "id": 696,
  "name": "Magvit Syrup 200ml",
  "category": "supplements",
  "price": 720.0,
  "originalPrice": null,
  "image": "https://www.meldinpharma.com/web/image/product.product/5541/image_1920?unique=ded683e",
  "description": "Magvit Syrup 200ml – magnesium and vitamin supplement for overall wellness.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 697,
  "name": "Malaraquin Tablets 250mg 100's",
  "category": "antimalarials",
  "price": 2350.0,
  "originalPrice": null,
  "image": "https://www.evanspharmacy.com/images/malarone-100mg-250mg-single-tablet-adults-children-over-40kg-p454-794_zoom.jpg",
  "description": "Malaraquin Tablets 250mg 100's – antimalarial medication used in prevention and treatment of malaria.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 698,
  "name": "Malaraquin Syrup 60ml",
  "category": "antimalarials",
  "price": 680.0,
  "originalPrice": null,
  "image": "https://medecify.com/storages/2025/03/IMG-58-scaled.jpeg",
  "description": "Malaraquin Syrup 60ml – pediatric antimalarial oral suspension.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 699,
  "name": "Malacur 20/120mg Tablets 6's",
  "category": "antimalarials",
  "price": 420.0,
  "originalPrice": null,
  "image": "https://pharmadream.io/drugs/1791-origin.png",
  "description": "Malacur 20/120mg Tablets 6's – Artemether/Lumefantrine combination for malaria treatment.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 700,
  "name": "Malacur 20/120mg Tablets 12's",
  "category": "antimalarials",
  "price": 740.0,
  "originalPrice": null,
  "image": "https://pharmadream.io/drugs/1791-origin.png",
  "description": "Malacur 20/120mg Tablets 12's – effective malaria treatment.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 701,
  "name": "Malacur 20/120mg Tablets 18's",
  "category": "antimalarials",
  "price": 1095.0,
  "originalPrice": null,
  "image": "https://www.santetropicale.com/manelec/fr/salvat/images/malacur/cp.jpg",
  "description": "Malacur 20/120mg Tablets 18's – Artemether/Lumefantrine tablets for complete malaria therapy.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 702,
  "name": "Malacur 20/120mg Tablets 24's",
  "category": "antimalarials",
  "price": 1450.0,
  "originalPrice": null,
  "image": null,
  "description": "Malacur 20/120mg Tablets 24's – full course malaria treatment pack.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 703,
  "name": "Malafin 500mg Tabs 100's",
  "category": "antimalarials",
  "price": 3790.0,
  "originalPrice": null,
  "image": "https://viaglobalhealth.com/wp-content/uploads/2021/07/CDI-Sulphamethoxyprazine-Malafin-30S.jpg",
  "description": "Malafin 500mg Tabs 100's – used in malaria prophylaxis and treatment.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 704,
  "name": "Malafin Syrup 60ml",
  "category": "antimalarials",
  "price": 760.0,
  "originalPrice": null,
  "image": null,
  "description": "Malafin Syrup 60ml – pediatric malaria prevention and treatment.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 705,
  "name": "Malaratab 100mg Tablets 100's",
  "category": "antimalarials",
  "price": 3120.0,
  "originalPrice": null,
  "image": null,
  "description": "Malaratab 100mg Tablets 100's – treatment and prophylaxis of malaria.",
  "badge": null,
  "rating": 4.3
},
{
  "id": 706,
  "name": "Malcure Tablets 20/120mg 24's",
  "category": "antimalarials",
  "price": 1450.0,
  "originalPrice": null,
  "image": "https://5.imimg.com/data5/SELLER/Default/2024/3/402827107/ID/AQ/ST/6669899/artemether-20-mg-lumefantrine-120-mg-dispersible-tablet.jpg",
  "description": "Malcure Tablets 20/120mg 24's – Artemether/Lumefantrine antimalarial therapy.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 707,
  "name": "Malcure Tablets 20/120mg 12's",
  "category": "antimalarials",
  "price": 720.0,
  "originalPrice": null,
  "image": null,
  "description": "Malcure Tablets 20/120mg 12's – effective treatment for malaria infection.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 708,
  "name": "Malcure Tablets 20/120mg 18's",
  "category": "antimalarials",
  "price": 1080.0,
  "originalPrice": null,
  "image": null,
  "description": "Malcure Tablets 20/120mg 18's – combination malaria therapy pack.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 709,
  "name": "Malcure Tablets 20/120mg 6's",
  "category": "antimalarials",
  "price": 395.0,
  "originalPrice": null,
  "image": null,
  "description": "Malcure Tablets 20/120mg 6's – Artemether/Lumefantrine malaria tablets for children.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 710,
  "name": "Malocid Suspension 100ml",
  "category": "gastrointestinal",
  "price": 540.0,
  "originalPrice": null,
  "image": null,
  "description": "Malocid Suspension 100ml – antacid suspension for indigestion and stomach upset.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 711,
  "name": "Malocid Suspension 200ml",
  "category": "gastrointestinal",
  "price": 780.0,
  "originalPrice": null,
  "image": null,
  "description": "Malocid Suspension 200ml – provides relief from acid reflux and heartburn.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 712,
  "name": "Malocid Tablets 100's",
  "category": "gastrointestinal",
  "price": 490.0,
  "originalPrice": null,
  "image": null,
  "description": "Malocid Tablets 100's – chewable antacid tablets for acidity relief.",
  "badge": null,
  "rating": 4.3
},
{
  "id": 713,
  "name": "Malocide 250mg Tablets 100's",
  "category": "antimalarials",
  "price": 3590.0,
  "originalPrice": null,
  "image": null,
  "description": "Malocide 250mg Tablets 100's – chloroquine phosphate tablets for malaria treatment.",
  "badge": null,
  "rating": 4.5
},
{
  "id": 714,
  "name": "Malocide Syrup 60ml",
  "category": "antimalarials",
  "price": 720.0,
  "originalPrice": null,
  "image": null,
  "description": "Malocide Syrup 60ml – pediatric antimalarial oral suspension.",
  "badge": null,
  "rating": 4.4
},
{
  "id":715,
  "name": "Malodar Tabs 100mg 100's",
  "category": "antimalarials",
  "price": 2980.0,
  "originalPrice": null,
  "image": "https://hpa.chebupharma.com/web/image/product.template/16410/image",
  "description": "Malodar Tabs 100mg 100's – malaria prophylaxis and treatment tablets.",
  "badge": null,
  "rating": 4.3
},
{
  "id": 716,
  "name": "Malsaquin Tablets 250mg 100's",
  "category": "antimalarials",
  "price": 3320.0,
  "originalPrice": null,
  "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/498818622/TJ/PM/CG/107184427/malaquine-chloroquine-phosphate-tablets.jpeg",
  "description": "Malsaquin Tablets 250mg 100's – chloroquine-based malaria treatment.",
  "badge": null,
  "rating": 4.4
},
{
  "id": 717,
  "name": "j",
  "category": "nutrition",
  "price": 695.0,
  "originalPrice": null,
  "image": null,
  "description": "Maltex Junior 500g – nutritious malt-based drink for children’s growth and development.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 718,
  "name": "Maltex Original 500g",
  "category": "nutrition",
  "price": 685.0,
  "originalPrice": null,
  "image": null,
  "description": "Maltex Original 500g – malt-based nutritious beverage for energy and wellness.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 719,
  "name": "Maltex Plus 500g",
  "category": "nutrition",
  "price": 715.0,
  "originalPrice": null,
  "image": null,
  "description": "Maltex Plus 500g – fortified malt drink for extra nutrition and vitality.",
  "badge": null,
  "rating": 4.7
},
{
  "id": 800,
  "name": "Durex Extra Safe Condoms 3's",
  "category": "contraceptives",
  "price": 600.0,
  "originalPrice": null,
  "image": "./",
  "description": "Maltex Plus 500g – fortified malt drink for extra nutrition and vitality.",
  "badge": null,
  "rating": 4.7
}



]






// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const sortFilter = document.getElementById('sortFilter');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const backToTopBtn = document.getElementById('backToTop');
const loadingOverlay = document.getElementById('loadingOverlay');
const newsletterForm = document.getElementById('newsletterForm');

// State
let displayedProducts = 8;
let filteredProducts = [...products];
let isLoading = false;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        renderProducts();
        setupEventListeners();
        animateOnScroll();
        initScrollAnimations();
    }, 1000);
});

// Enhanced Cart Management System (moved outside function)
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let compareList = JSON.parse(localStorage.getItem('compareList')) || [];

// Event Listeners
function setupEventListeners() {
    // Search and filters
    if (searchInput) searchInput.addEventListener('input', debounce(handleSearch, 300));
    if (categoryFilter) categoryFilter.addEventListener('change', handleFilter);
    if (priceFilter) priceFilter.addEventListener('change', handleFilter);
    if (sortFilter) sortFilter.addEventListener('change', handleSort);
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', handleLoadMore);
    
    // Navigation
    setupMobileMenu();
    setupSmoothScroll();
    setupNavbarScroll();
    
    // Back to top button
    setupBackToTop();
    
    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Category cards
    setupCategoryCards();
    
    // Contact form (with null check)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            if (!submitBtn) return;
            
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Message Sent!</span>';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                // Reset form
                this.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = 'linear-gradient(135deg, #2563eb, #7c3aed)';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
    
    // Form field focus effects
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            const icon = this.nextElementSibling;
            if (icon) {
                icon.style.color = '#2563eb';
            }
        });
        
        input.addEventListener('blur', function() {
            const icon = this.nextElementSibling;
            if (icon) {
                icon.style.color = '#9ca3af';
            }
        });
    });
}

// Cart Management Functions
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    
    saveCart();
    updateCartUI();
    showCartNotification(product.name, 'added');
}

function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showCartNotification(product?.name || 'Item', 'removed');
}

function updateCartQuantity(productId, newQuantity) {
    newQuantity = parseInt(newQuantity);
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartUI();
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
    showCartNotification('Cart', 'cleared');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function calculateCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Wishlist Management
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showCartNotification(product.name, 'removed from wishlist');
    } else {
        wishlist.push(product);
        showCartNotification(product.name, 'added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

// Compare List Management
function toggleCompare(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = compareList.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        compareList.splice(existingIndex, 1);
        showCartNotification(product.name, 'removed from compare');
    } else {
        if (compareList.length >= 4) {
            showCartNotification('Maximum 4 items', 'can be compared');
            return;
        }
        compareList.push(product);
        showCartNotification(product.name, 'added to compare');
    }
    
    localStorage.setItem('compareList', JSON.stringify(compareList));
    updateCompareUI();
}

function isInCompare(productId) {
    return compareList.some(item => item.id === productId);
}

// Mobile menu functionality
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.getElementById('mainMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !expanded);
        });
        
        // Close menu when clicking on a link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }
}

// Smooth scroll for navigation links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar scroll effect
function setupNavbarScroll() {
    window.addEventListener('scroll', handleNavbarScroll);
}

function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 1)';
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

// Back to top button
function setupBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Category cards functionality
function setupCategoryCards() {
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            categoryFilter.value = category;
            handleFilter();
            scrollToProducts();
        });
    });
}

// Newsletter form submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        e.target.reset();
    }
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    displayedProducts = 8;
    renderProducts();
    updateLoadMoreButton();
}

// Filter functionality
function handleFilter() {
    const category = categoryFilter.value;
    const priceRange = priceFilter.value;
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredProducts = products.filter(product => {
        let categoryMatch = !category || product.category === category;
        let priceMatch = true;
        let searchMatch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);
        
        if (priceRange) {
            const [min, max] = priceRange.split('-').map(p => p.replace('+', ''));
            if (max) {
                priceMatch = product.price >= parseInt(min) && product.price <= parseInt(max);
            } else {
                priceMatch = product.price >= parseInt(min);
            }
        }
        
        return categoryMatch && priceMatch && searchMatch;
    });
    
    displayedProducts = 16;
    renderProducts();
    updateLoadMoreButton();
}
const slides = document.querySelectorAll('.slider-image');
    let currentIndex = 0;

    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, 10000); // Change image every 3 seconds

// Sort functionality
function handleSort() {
    const sortValue = sortFilter.value;
    
    switch (sortValue) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    renderProducts();
}

// Load more functionality
function handleLoadMore() {
    if (isLoading) return;
    
    isLoading = true;
    loadMoreBtn.innerHTML = '<div class="loading"></div> Loading...';
    loadMoreBtn.disabled = true;
    
    setTimeout(() => {
        displayedProducts += 16;
        renderProducts();
        updateLoadMoreButton();
        isLoading = false;
        loadMoreBtn.innerHTML = '<span>Load More Products</span><i class="fas fa-chevron-down"></i>';
        loadMoreBtn.disabled = false;
    }, 1000);
}

// Render products
function renderProducts() {
    const currentProducts = filteredProducts.slice(0, displayedProducts);
    
    if (currentProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = currentProducts.map((product, index) => `
        <div class="product-card" data-aos="fade-up" data-aos-delay="${(index % 4) * 100}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
            </div>
            <div class="product-content">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-text">(${product.rating})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="current-price">KES ${product.price.toLocaleString()}</span>
                        ${product.originalPrice ? `<span class="original-price">KES ${product.originalPrice.toLocaleString()}</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                        <span>Add to Cart</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateLoadMoreButton();
    initScrollAnimations();
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return `<div class="product-stars">${stars}</div>`;
}

// Update load more button
function updateLoadMoreButton() {
    if (displayedProducts >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
}

// Enhanced Add to Cart with Animation
function addToCartWithAnimation(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const button = event.target.closest('.add-to-cart-btn');
    const originalContent = button.innerHTML;
    
    // Add loading state
    button.innerHTML = '<div class="spinner"></div> Adding...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        addToCart(productId);
        
        button.innerHTML = '<i class="fas fa-check"></i> Added!';
        button.style.background = 'var(--success-color, #10b981)';
        
        // Reset button after 2 seconds
        setTimeout(() => {
            button.innerHTML = originalContent;
            button.style.background = '';
            button.disabled = false;
        }, 2000);
    }, 800);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Get category name
function getCategoryName(category) {
    const categoryNames = {
        'skincare': 'Skincare',
        'haircare': 'Hair Care',
        'supplements': 'Supplements',
        'baby': 'Baby Care',
        'medicine': 'Medicine',
        'prescription':'Prescription medications'
    };
    return categoryNames[category] || category;
}

// Get badge text
function getBadgeText(badge) {
    const badgeTexts = {
        'bestseller': 'Best Seller',
        'new': 'New',
        'sale': 'Sale'
    };
    return badgeTexts[badge] || badge;
}

// Animate on scroll
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px  0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    document.querySelectorAll('.product-card, .feature-card, .category-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Initialize AOS (Animate On Scroll) alternative
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-aos]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => observer.observe(el));
}

// Scroll to sections
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function scrollToAbout() {
    document.getElementById('about').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Loading overlay functions
function showLoading() {
    loadingOverlay.classList.add('visible');
}

function hideLoading() {
    loadingOverlay.classList.remove('visible');
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// CSS for AOS animations
const style = document.createElement('style');
style.textContent = `
    [data-aos="fade-up"] {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    [data-aos="fade-up"].aos-animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .product-rating {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
    
    .product-stars {
        display: flex;
        gap: 0.125rem;
    }
    
    .product-stars i {
        font-size: 0.875rem;
        color: var(--accent-color);
    }
    
    .rating-text {
        font-size: 0.875rem;
        color: var(--text-secondary);
        font-weight: 500;
    }
`;
document.head.appendChild(style);

// Performance optimization: Lazy load images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading when DOM is loaded
document.addEventListener('DOMContentLoaded', setupLazyLoading);

// Update Cart UI Elements
function updateCartUI() {
    // Update cart count in navigation
    const cartCountElements = document.querySelectorAll('.cart-count');
    const itemCount = getCartItemCount();
    
    cartCountElements.forEach(element => {
        element.textContent = itemCount;
        element.style.display = itemCount > 0 ? 'inline' : 'none';
    });
    
    // Update cart sidebar if exists
    renderCartSidebar();
}

function updateWishlistUI() {
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    wishlistCountElements.forEach(element => {
        element.textContent = wishlist.length;
        element.style.display = wishlist.length > 0 ? 'inline' : 'none';
    });
}

function updateCompareUI() {
    const compareCountElements = document.querySelectorAll('.compare-count');
    compareCountElements.forEach(element => {
        element.textContent = compareList.length;
        element.style.display = compareList.length > 0 ? 'inline' : 'none';
    });
}

// Enhanced Cart Notifications
function showCartNotification(productName, action) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    
    const iconMap = {
        'added': 'fas fa-check-circle',
        'removed': 'fas fa-times-circle',
        'cleared': 'fas fa-trash',
        'added to wishlist': 'fas fa-heart',
        'removed from wishlist': 'far fa-heart',
        'added to compare': 'fas fa-balance-scale',
        'removed from compare': 'fas fa-balance-scale',
        'can be compared': 'fas fa-exclamation-triangle'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="${iconMap[action] || 'fas fa-info-circle'}"></i>
            <span><strong>${productName}</strong> ${action}!</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Cart Sidebar Rendering
function renderCartSidebar() {
    let cartSidebar = document.getElementById('cartSidebar');
    if (!cartSidebar) {
        cartSidebar = document.createElement('div');
        cartSidebar.id = 'cartSidebar';
        cartSidebar.className = 'cart-sidebar';
        document.body.appendChild(cartSidebar);
    }
    
    const total = calculateCartTotal();
    const itemCount = getCartItemCount();
    
    cartSidebar.innerHTML = `
        <div class="cart-sidebar-header">
            <h3>Shopping Cart (${itemCount})</h3>
            <button class="close-cart" onclick="toggleCartSidebar(false)">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="cart-sidebar-body">
            ${cart.length === 0 ? 
                '<div class="empty-cart"><p>Your cart is empty</p><i class="fas fa-shopping-cart"></i></div>' :
                cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-details">
                            <h4 class="cart-item-name">${item.name}</h4>
                            <p class="cart-item-price">KES ${item.price.toLocaleString()}</p>
                            <div class="cart-item-quantity">
                                <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" class="qty-btn">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <span class="quantity">${item.quantity}</span>
                                <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" class="qty-btn">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="remove-item">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `).join('')
            }
        </div>
        ${cart.length > 0 ? `
            <div class="cart-sidebar-footer">
                <div class="cart-total">
                    <strong>Total: KES ${total.toLocaleString()}</strong>
                </div>
                <div class="cart-actions">
                    <button class="btn btn-outline" onclick="toggleCartSidebar(false)">Continue Shopping</button>
                    <button class="btn btn-primary" onclick="proceedToCheckout()">Checkout</button>
                </div>
            </div>
        ` : ''}
    `;
}

// Toggle Cart Sidebar
function toggleCartSidebar(show) {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('active', show);
    }
}

// Dynamic Dropdown Population
function populateDropdownMenus() {
    // Get unique categories from products
    const categoryProducts = {};
    products.forEach(product => {
        const category = product.category;
        if (!categoryProducts[category]) {
            categoryProducts[category] = [];
        }
        categoryProducts[category].push(product);
    });
    
    // Define category mappings for dropdowns
    const dropdownMappings = {
        'Condition': {
            'aches & pain': ['pharmacy', 'pain relief', 'medicine'],
            'cough & flu': ['cough & flu', 'respiratory'],
            'allergies': ['allergies'],
            'diabetes': ['diabetes'],
            'digestive issues': ['antacids & digestion'],
            'oral care': ['oral-care'],
            'first aid': ['healthcare'],
            'anti infectives': ['antibiotics', 'antiviral']
        },
        'Prescriptions': {
            'family planning': ['contraceptives'],
            'anti infective': ['antibiotics', 'antiparasitic'],
            'analgesics': ['pain relief', 'pharmacy'],
            'dermatological': ['skincare', 'acne'],
            'healthcare equipment': ['medical devices', 'diagnostics'],
            'anti allergens': ['allergies']
        },
        'Personal Care': {
            'shower gels & soaps': ['personal care', 'skincare'],
            'sanitary care': ['feminine-care'],
            'oral care': ['oral-care'],
            'mens grooming': ['men-care', 'men personal care'],
            'feminine care': ['feminine-care', 'women personal care'],
            'hair care': ['haircare'],
            'eye care': ['eyecare']
        }
    };
    
    // Populate each dropdown
    Object.keys(dropdownMappings).forEach(dropdownName => {
        const dropdown = document.querySelector(`[aria-haspopup="true"] + .dropdown-menu`);
        if (dropdown) {
            const mappings = dropdownMappings[dropdownName];
            
            Object.keys(mappings).forEach(itemName => {
                const categories = mappings[itemName];
                const relevantProducts = categories.flatMap(cat => categoryProducts[cat] || []);
                
                if (relevantProducts.length > 0) {
                    const dropdownItem = dropdown.querySelector(`[href="#"]:contains("${itemName}")`);
                    if (dropdownItem) {
                        dropdownItem.addEventListener('click', (e) => {
                            e.preventDefault();
                            filterByMultipleCategories(categories);
                            scrollToProducts();
                        });
                        
                        // Add product count
                        const productCount = relevantProducts.length;
                        if (!dropdownItem.querySelector('.product-count')) {
                            const countSpan = document.createElement('span');
                            countSpan.className = 'product-count';
                            countSpan.textContent = `(${productCount})`;
                            dropdownItem.appendChild(countSpan);
                        }
                    }
                }
            });
        }
    });
}

// Filter by Multiple Categories
function filterByMultipleCategories(categories) {
    filteredProducts = products.filter(product => 
        categories.includes(product.category)
    );
    displayedProducts = 8;
    renderProducts();
    updateLoadMoreButton();
}

// Enhanced Product Search with Suggestions
function setupAdvancedSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    // Create suggestions dropdown
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'search-suggestions';
    suggestionsContainer.style.display = 'none';
    searchInput.parentNode.appendChild(suggestionsContainer);
    
    searchInput.addEventListener('input', debounce((e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            suggestionsContainer.style.display = 'none';
            handleSearch(e); // Continue with normal search
            return;
        }
        
        // Get search suggestions
        const suggestions = getSearchSuggestions(query);
        renderSearchSuggestions(suggestions, suggestionsContainer);
        
        // Perform normal search
        handleSearch(e);
    }, 300));
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchInput.parentNode.contains(e.target)) {
            suggestionsContainer.style.display = 'none';
        }
    });
}

function getSearchSuggestions(query) {
    const suggestions = new Set();
    const maxSuggestions = 8;
    
    products.forEach(product => {
        // Product name suggestions
        if (product.name.toLowerCase().includes(query)) {
            suggestions.add({
                type: 'product',
                text: product.name,
                data: product
            });
        }
        
        // Category suggestions
        if (product.category.toLowerCase().includes(query)) {
            suggestions.add({
                type: 'category',
                text: getCategoryName(product.category),
                data: product.category
            });
        }
        
        // Brand suggestions (extract from product name)
        const words = product.name.split(' ');
        words.forEach(word => {
            if (word.toLowerCase().includes(query) && word.length > 2) {
                suggestions.add({
                    type: 'brand',
                    text: word,
                    data: word
                });
            }
        });
    });
    
    return Array.from(suggestions).slice(0, maxSuggestions);
}

function renderSearchSuggestions(suggestions, container) {
    if (suggestions.length === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item" onclick="selectSuggestion('${suggestion.type}', '${suggestion.data}', '${suggestion.text}')">
            <i class="${getSuggestionIcon(suggestion.type)}"></i>
            <span>${suggestion.text}</span>
            <small>${suggestion.type}</small>
        </div>
    `).join('');
    
    container.style.display = 'block';
}

function getSuggestionIcon(type) {
    const icons = {
        'product': 'fas fa-box',
        'category': 'fas fa-tags',
        'brand': 'fas fa-copyright'
    };
    return icons[type] || 'fas fa-search';
}

function selectSuggestion(type, data, text) {
    const searchInput = document.getElementById('searchInput');
    const suggestionsContainer = document.querySelector('.search-suggestions');
    
    if (type === 'product') {
        searchInput.value = text;
        handleSearch({ target: searchInput });
    } else if (type === 'category') {
        categoryFilter.value = data;
        handleFilter();
        searchInput.value = '';
    } else if (type === 'brand') {
        searchInput.value = text;
        handleSearch({ target: searchInput });
    }
    
    suggestionsContainer.style.display = 'none';
    scrollToProducts();
}

// Checkout Process
function proceedToCheckout() {
    if (cart.length === 0) {
        showCartNotification('Your cart is empty', 'can be compared');
        return;
    }
    
    // Simple checkout - in a real app, this would redirect to a checkout page
    const total = calculateCartTotal();
    const confirmed = confirm(`Proceed to checkout?\nTotal: KES ${total.toLocaleString()}\n\nThis will redirect you to the payment page.`);
    
    if (confirmed) {
        // In a real application, redirect to secure checkout
        alert('Redirecting to secure checkout... (Demo only)');
        // window.location.href = '/checkout';
    }
}

// Initialize all enhanced features
function initializeEnhancedFeatures() {
    // Initialize cart UI
    updateCartUI();
    updateWishlistUI();
    updateCompareUI();
    
    // Setup advanced search
    setupAdvancedSearch();
    
    // Populate dropdown menus
    populateDropdownMenus();
    
    // Add cart icon click handler
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => toggleCartSidebar(true));
    }
}

// Dark mode toggle
document.addEventListener('DOMContentLoaded', function () {
  const darkModeToggle = document.getElementById('darkModeToggle');
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');
    });
  }

  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.getElementById('mainMenu');
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', !expanded);
    });
  }
  
  // Initialize enhanced features
  initializeEnhancedFeatures();
});
