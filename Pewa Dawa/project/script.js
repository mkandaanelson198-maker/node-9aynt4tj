

const productData = [
            {
            id: '300',
            name: 'Premium Multivitamin Complex',
            category: 'Supplements',
            price: 1250,
            originalPrice: 1500,
            image:'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg',
            description: 'A comprehensive multivitamin complex designed to support overall health and wellness.',
            features: [
                'Contains 25 essential vitamins and minerals',
                'Supports immune system function',
                'Promotes energy and vitality',
                'Third-party tested for purity'
            ],
            images: [
                'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg',
                'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg',
                'https://images.pexels.com/photos/4047074/pexels-photo-4047074.jpeg'
            ],
            rating: 4.2,
            reviewCount: 128,
            inStock: true,
            sku: '300',
            brand: 'Pewa Dawa'
            },
            {
            id: '300',
            name: 'contraceptives',
            category: 'Supplements',
            price: 1250,
            originalPrice: 1500,
            description: 'A comprehensive multivitamin complex designed to support overall health and wellness.',
            features: [
                'Contains 25 essential vitamins and minerals',
                'Supports immune system function',
                'Promotes energy and vitality',
                'Third-party tested for purity'
            ],
            images: [
                'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg',
                'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg',
                'https://images.pexels.com/photos/4047074/pexels-photo-4047074.jpeg'
            ],
            rating: 4.2,
            reviewCount: 128,
            inStock: true,
            sku: '300',
            brand: 'Pewa Dawa'
            },
          ]
      
const products = [
  {
    id: '300',
    name: 'Advanced Hair Growth Cream 100ml',
    category: 'Haircare',
    image:'https://m.media-amazon.com/images/I/61AJUn5cpeL._SL1080_.jpg',
    price: 2480,
    originalPrice: 3000,
    description: 'Premium hair growth formula with natural ingredients for stronger, healthier hair',
    features: [
      'Contains 25 essential vitamins and minerals',
      'grows hair faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'
    ],
    images: [
      'https://m.media-amazon.com/images/I/61AJUn5cpeL._SL1080_.jpg',
      'https://m.media-amazon.com/images/I/61AJUn5cpeL._SL1080_.jpg',
      'https://m.media-amazon.com/images/I/61AJUn5cpeL._SL1080_.jpg',
      'https://m.media-amazon.com/images/I/61AJUn5cpeL._SL1080_.jpg'
    ],
    rating: 4.4,
    reviewCount: 128,
    inStock: true,
    sku: '300',
    brand: 'Pewa Dawa',
    badge: 'Popular'
  },
  {
        id: 1860,
        name: "Kotex Maxi Essential Pads Long 7's",
        category: "menstrual care",
        price: 85,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19496_main.jpg",
        description: "The Kotex Maxi Essentials Pads Long 7's are sanitary pads designed to provide long-lasting absorption and comfortable protection. They are made for daytime use and feature a soft, breathable top sheet and wings for a secure fit. ",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1861,
        name: "Kotex Ultra Sanitary Pads Long 8's",
        category: "menstrual care",
        price: 200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19497_main.jpg",
        description: "Kotex Ultra Sanitary Pads Long 8 are sanitary pads designed to provide long-lasting absorption and comfortable protection. They are made for daytime use and feature a soft, breathable top sheet and wings for a secure fit. ",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1862,
        name: "Kotex Ultra Sanitary Pads Long Value Pack 16's",
        category: "menstrual care",
        price: 200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19500_1.jpg",
        description: "The Kotex Ultra Long Pads 16's are a type of sanitary pad designed for menstrual flow, and are well-regarded for their absorbency and comfort. They are a 'long' version, which indicates a larger size for better coverage, though they are not as long as overnight-specific pads",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1863,
        name: "Kotex Ultra Sanitary Pads Long Value Pack 16's",
        category: "menstrual care",
        price: 200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19500_1.jpg",
        description: "The Kotex Ultra Long Pads 16's are a type of sanitary pad designed for menstrual flow, and are well-regarded for their absorbency and comfort. They are a 'long' version, which indicates a larger size for better coverage, though they are not as long as overnight-specific pads",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1864,
        name: "Kotex Mini Tampons 16's",
        category: "menstrual care",
        price: 455,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19501_main.jpg",
        description: "The Kotex Mini Tampons 16's are designed for light flow or for use toward the end of your period. They are known for being discreet, comfortable, and easy to use. Several pharmacies and online shops in Kenya carry this product.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1865,
        name: "Kotex Normal Tampons 16's",
        category: "menstrual care",
        price: 455,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19502_main.jpg",
        description: "The Kotex Mini Normal 16's are designed for normal flow or for use toward the end of your period. They are known for being discreet, comfortable, and easy to use. Several pharmacies and online shops in Kenya carry this product.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1866,
        name: "Kotex Super Tampons 16's",
        category: "menstrual care",
        price: 490,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19503_Main.jpg",
        description: "The Kotex Super Normal 16's are designed for normal flow or for use toward the end of your period. They are known for being discreet, comfortable, and easy to use. Several pharmacies and online shops in Kenya carry this product.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1867,
        name: "Kotex Super Tampons 16's",
        category: "menstrual care",
        price: 490,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19503_Main.jpg",
        description: "The Kotex Mini Normal 16's are designed for normal flow or for use toward the end of your period. They are known for being discreet, comfortable, and easy to use. Several pharmacies and online shops in Kenya carry this product.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1867,
        name: "Kotex Super Tampons 16's",
        category: "menstrual care",
        price: 490,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/19503_Main.jpg",
        description: "The Kotex Mini Normal 16's are designed for normal flow or for use toward the end of your period. They are known for being discreet, comfortable, and easy to use. Several pharmacies and online shops in Kenya carry this product.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1868,
        name: "Kotex  Normal  Panty Liners  40's ",
        category: "menstrual care",
        price: 390,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Kortex/46372_main.jpg",
        description: "The Kotex Normal Panty Liners 40's are ultra-thin, breathable liners designed for everyday freshness and light protection. They are a popular and widely available product in Kenya, suitable for daily discharge, light flow days, or as a backup for other menstrual products",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Kotex',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1869,
        name: "Always Maxi Thick Extra Long 7's",
        category: "menstrual care",
        price: 130,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/23385_main.jpg",
        description: "Always Maxi Thick Extra Long 7's are thick sanitary pads designed for heavy flow and overnight use, offering up to 8 hours of protection with a combination of an absorbent core, side Leak Guard barriers, and stay-put flexi-wings. They feature a soft, dry-feel top sheet, extra-long and wide coverage for secure fit, and are not bulky, providing comfort without showing through clothes. The pads can also be matched to your pant size for a better fit. ",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1870,
        name: "Always Maxi Duo Thick Extra Long 14's",
        category: "menstrual care",
        price: 160,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/23389_main (1).jpg",
        description: "Always Maxi Thick Extra Long 14's are thick sanitary pads designed for heavy flow and overnight use, offering up to 8 hours of protection with a combination of an absorbent core, side Leak Guard barriers, and stay-put flexi-wings. They feature a soft, dry-feel top sheet, extra-long and wide coverage for secure fit, and are not bulky, providing comfort without showing through clothes. The pads can also be matched to your pant size for a better fit. ",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1871,
        name: "Always Everyday Normal Panty Liners 20's",
        category: "menstrual care",
        price: 310,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/23397_main.jpg",
        description: "The Always Everyday Normal Panty Liners 20's are designed for daily use to provide light, discreet protection and help you feel fresh throughout the day. They are a good option for light discharge, spotting, or as an extra layer of protection.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1872,
        name: "Always Maxi Thick Long 14's",
        category: "menstrual care",
        price: 192,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/44347_main.jpg",
        description: "The Always Maxi Thick Long 14's are sanitary pads designed for heavy flow, offering up to 8 hours of protection. The pads are extra long for increased coverage, and feature a thick, absorbent core for superior protection against leak",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    
    {
        id: 1873,
        name: "Always Maxi Duo Thick Extra Long 14's",
        category: "menstrual care",
        price: 200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/83473_main.jpg",
        description: "The Always Maxi Duo Thick Extra Long 14's is a sanitary pad designed for heavy flow, offering extended coverage and comfort. A duo pack contains 14 pads.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and hars']
    },
    {
        id: 1874,
        name: "Always Soft Maxi Thick Long Pads 8's ",
        category: "menstrual care",
        price: 126,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/85073_main (1).jpg",
        description: "Always Soft Maxi Thick Long Pads 8's are sanitary pads designed for overnight or heavy-flow protection, featuring a thick, absorbent core, a soft, cotton-like top layer, and long wings for a secure fit. These pads are available for purchase online from Pewa Dawa",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and hars']
    },
    {
        id: 1875,
        name: "Always EveryDay Normal Economy Panty Liners 40s",
        category: "menstrual care",
        price: 320,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/616363_main.jpg",
        description: "Always EveryDay Normal Economy Panty Liners 40s are thin, daily-use panty liners for light discharge or freshness, available in a pack of 40. These liners are designed to be breathable and stay in place securely, providing dryness and comfort throughout the day.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and hars']
    },
    {
        id: 1876,
        name: "Always Daily Panty Liners Large 16's Scented ",
        category: "menstrual care",
        price: 390,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/always/Greenspoon-always-daily-liners-large-100-odour-2-of-1.jpg",
        description: "Always Daily Liners Large 16 Pack offer breathable comfort and reliable protection for everyday freshness. Designed with a soft top layer, they stay discreet under clothing, lock in moisture, and adapt to your body’s movements. Perfect for daily use, pre- and post-period days, or light discharge.",
        rating:4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and hars']
    },
    {
        id: 4000,
        name: "Alison Coconut Massage Oil 200ml",
        category: "special bodycare",
        price: 350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised body care/Alisons/Alison Coconut Massage Oil 200ml.JPG",
        description: " Alison Coconut Massage Oil 200ml is a blend of natural oils designed for relaxation, muscle relief, and skin nourishment. It is moisturizing, has a smooth and non-greasy texture, and is formulated to soothe muscles, promote circulation, and leave skin soft and hydrated. It can be used for therapeutic massages or as a daily body oil. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Alisons',
        badge: 'soft',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4001,
        name: "Alison Ideal Pure Castor Oil 200ml",
        category: "special bodycare",
        price: 670,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised body care/Alisons/Alison Ideal Pure Castor Oil 200ml.JPG",
        description: " Alison Ideal Pure Castor Oil 200ml is a versatile, 100% pure castor oil used for skin and hair care. The oil is rich in ricinoleic acid, vitamin E, and essential fatty acids, making it a deep moisturizer with healing properties.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Alisons',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4002,
        name: "Alison Ideal Pure Glycerine 200ml",
        category: "special bodycare",
        price: 350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised body care/Alisons/Alison Ideal Pure Glycerine 200ml.JPG",
        description: "Alison Ideal Pure Glycerine 200ml is a skincare product formulated to moisturize and nourish dry skin. The pure, high-quality glycerin is known for its ability to lock in moisture and can be used on the face and body",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Alisons',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4003,
        name: "Alison Scalp 0il 60ml ",
        category: "special bodycare",
        price: 350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised body care/Alisons/Greenspoon-alison-scalp-oil-2-of-1-1-720x480.jpg",
        description: "Alison's Scalp Oil is a hair care product made by the brand Alison's, which is available in Kenya through several online and physical retailers. It is designed to nourish, moisturize, and strengthen the hair and scalp while minimizing dandruff and hair loss.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Alisons',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4004,
        name: "Alisons Avocado Oil & Lanolin Hair Food 50g",
        category: "special bodycare",
        price: 105,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised body care/Alisons/greenspoon-alisons-avocado-2-of-1-720x480.jpg",
        description: "Alison's Avocado Oil & Lanolin Hair Food 50g is a nourishing hair treatment designed to moisturize and strengthen hair. It is infused with avocado oil, lanolin, and argan oil to soften and smooth hair, reduce dryness, and add shine.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Alisons',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4100,
        name: "Adidas 3-in-1-Climacool Shower Gel 250ml",
        category: "shower-gels",
        price: 3350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-3-in-1-climacool-shower-gel-250ml.jpg",
        description: "The Adidas 3-in-1 Climacool Shower Gel 250ml is a multipurpose product that cleanses the body, face, and hair. It features a formula with move-activated fresh capsules for long-lasting freshness, a cool scent with notes of lemon, mint, and lavender, and is pH-balanced for everyday use",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4101,
        name: "Adidas Active Skin Mind Shower Bar-mint cool 100g",
        category: "soaps and cleansers",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-active-skin-mind-shower-bar-with-wild-mint-cool-down-100g.jpg",
        description: "The Adidas Active Skin & Mind Cool Down Shower Bar is a 100g, vegan, and environmentally conscious body cleanser with a refreshing mint scent. It contains 97% natural ingredients, including mint essential oil, and is suitable for sensitive skin.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4102,
        name: "Adidas Dynamic Pulse Revitalising Shower Gel-250ml",
        category: "shower-gels",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-dynamic-pulse-revitalising-shower-gel-250ml.jpg",
        description: "Adidas Dynamic Pulse Revitalising Shower Gel is the ideal companion for those with a busy and active lifestyle. This 3-in-1 formula cleanses your body, face, and hair in one easy step, making your shower routine quick and efficient. Designed to invigorate, it refreshes the scalp while leaving skin feeling thoroughly clean.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
     {
        id: 4103,
        name: "Adidas Energy Kick Shower Gel-250ml",
        category: "shower-gels",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-energy-kick-shower-gel-250ml.jpg",
        description: "Adidas Energy Kick Shower Gel is the ideal companion for those with a busy and active lifestyle. This 3-in-1 formula cleanses your body, face, and hair in one easy step, making your shower routine quick and efficient. Designed to invigorate, it refreshes the scalp while leaving skin feeling thoroughly clean.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4104,
        name: "Adidas Fresh Endurance Shower Gel-250ml",
        category: "shower-gels",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-fresh-endurance-shower-gel-250ml.jpg",
        description: "Adidas Fresh Endurance Shower Gel is the ideal companion for those with a busy and active lifestyle. This 3-in-1 formula cleanses your body, face, and hair in one easy step, making your shower routine quick and efficient. Designed to invigorate, it refreshes the scalp while leaving skin feeling thoroughly clean.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4105,
        name: "Adidas Power Booster Shower Gel-250ml",
        category: "shower-gels",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-power-booster-shower-gel-250ml.jpg",
        description: "Adidas Power Booster Shower Gel is the ideal companion for those with a busy and active lifestyle. This 3-in-1 formula cleanses your body, face, and hair in one easy step, making your shower routine quick and efficient. Designed to invigorate, it refreshes the scalp while leaving skin feeling thoroughly clean.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4106,
        name: "Adidas Pre-Sleep Calm Shower Gel-250ml",
        category: "shower-gels",
        price: 1350,
        originalPrice: 1500,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-pre-sleep-calm-shower-gel-250ml.jpg",
        description: "Adidas Power Booster Shower Gel is the ideal companion for those with a busy and active lifestyle. This 3-in-1 formula cleanses your body, face, and hair in one easy step, making your shower routine quick and efficient. Designed to invigorate, it refreshes the scalp while leaving skin feeling thoroughly clean.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4107,
        name: "Adidas Pure-Game Shower Gel 250ml",
        category: "shower-gels",
        price: 350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-pure-game-shower-gel-250ml.jpg",
        description: "Refresh your daily routine with Adidas Pure Game Shower Gel, designed to invigorate and energise after every workout or busy day. This shower gel delivers a clean, revitalising scent that helps you feel ready to take on whatever comes next. It’s a perfect addition for those who appreciate a reliable and refreshing cleanse.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4108,
        name: "Adidas Team Force-3-in-1 Shower Gel 250ml",
        category: "shower-gels",
        price: 1150,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-team-force-3-in-1-shower-gel-with-orange-extract-250ml.jpg",
        description: "The Adidas Team Force 3-in-1 Shower Gel 250ml is an energizing, woody and citrus-scented formula designed for men that can be used on the body, hair, and face",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4109,
        name: "Adidas Force Aftershave For Men-100ml ",
        category: "men personal care",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-team-force-aftershave-for-men-100ml-team-force.jpg",
        description: "The Adidas TEAM Force Aftershave For Men is an aromatic citrus aftershave that was introduced in 2000. The formula is made for athletes, is dermatologically tested, and has a long-lasting scent. It is available as a 100ml splash-style aftershave ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4110,
        name: "Adidas Team Force Eau-de-toilette 50ml",
        category: "men personal care",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-team-force-eau-de-toilette-50ml.jpg",
        description: "Adidas Team Force Eau-de-toilette 50ml is an invigorating, sporty fragrance for men with woody and citrus notes. The scent, which was first launched in 2000, was created by the fragrance company Coty Inc. and is inspired by the strength of a team. The 50ml spray bottle is suitable for daily use",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4111,
        name: "Adidas Victory League-eau-de-toilette 100ml",
        category: "men personal care",
        price: 2800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/adidas-victory-league-eau-de-toilette-100ml.jpg",
        description: "Adidas Victory League-eau-de-toilette 100ml is an invigorating, sporty fragrance for men with woody and citrus notes. The scent, which was first launched in 2000, was created by the fragrance company Coty Inc. and is inspired by the strength of a team. The 50ml spray bottle is suitable for daily use",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4112,
        name: "Adidas Ice Dive Body Spray Deodorant- 150ml ",
        category: "men personal care",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/3616303440794_A1 (1).jpeg",
        description: "The Adidas Ice Dive Deodorant Body Spray is a 150ml aerosol spray for men with a fresh, oceanic, and woody fragrance. It is formulated to provide a long-lasting feeling of freshness and is advertised as being developed with athletes",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4113,
        name: "Adidas Dynamic Pulse Deo Body Spray 150ml ",
        category: "men personal care",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Dynamic Pulse Deo Body Spray 150ml.jpeg",
        description: "Adidas Dynamic Pulse Deo Body Spray 150mlis a 150ml aerosol spray for men with a fresh, oceanic, and woody fragrance. It is formulated to provide a long-lasting feeling of freshness and is advertised as being developed with athletes",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4114,
        name: "Adidas Pure Game edt 100ml ",
        category: "men personal care",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Pure Game edt 100ml.webp",
        description: "The Adidas Pure Game Eau de Toilette (EDT) 100ml is a woody and spicy fragrance for men that was launched in 2010 to coincide with the FIFA World Cup. It is designed for active, sporty men and is considered a fresh, clean, and versatile scent.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4115,
        name: "Adidas Team Force Deo Body Spray 150ml ",
        category: "men personal care",
        price: 600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Team Force Deo Body Spray 150ml.jpg",
        description: "The Adidas Team Force Deo Body Spray 150ml is an energizing, woody, and fresh deodorant designed for active men. Its vegan formula is dermatologically tested, helps neutralize body odor, and is described as not staining clothes",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4116,
        name: "Adidas Team Force Natural Spray 75ml ",
        category: "men personal care",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Team Force Natural Spray 75ml.jpg",
        description: "The Adidas Team Force Natural Spray 75ml is a deodorant body spray for men with a fresh, citrus, and woody scent. Designed for active men, its formula is vegan and dermatologically tested. The scent is described as energizing, long-lasting, and ideal for daily wear or sports activities",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4117,
        name: "Adidas Victory Edition Deo Body Spray 150ml ",
        category: "men personal care",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Victory Edition Deo Body Spray 150ml.png",
        description: "The Adidas Victory Edition Deo Body Spray 150ml for men features a vibrant, aromatic, and spicy fragrance inspired by the UEFA Champions League. The body spray provides a long-lasting feeling of freshness and is designed for football fans and athletes",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4118,
        name: "Adidas Champions League Victory Edition edt 100ml ",
        category: "men personal care",
        price: 600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Victory Edition edt 100ml.jpg",
        description: "The true sport brand for men and women, offering the best and most complete personal care line to be at your best 24/7/365 in any situation. Whether you like, love or live sports, adidas Body Care unlocks your full potential. Get ready. Inspired by the most prestigious European football club tournament, UEFA Champions League Victory Edition fragrance captures the adrenaline-charged excitement of scoring the game-changing goal. Aromatic and vibrant, the adidas Victory Edition Eau de Toilette is for football creators who are passionate about the beautiful game.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4119,
        name: "Adidas Victory League edt 100ml.",
        category: "men personal care",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Victory League edt 100ml.jpeg",
        description: "The Adidas Victory League Eau de Toilette is an oriental woody fragrance for men that was originally launched in 2006. The scent is meant to capture a sense of team spirit and victory. It is widely available at various online and local retailers.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4120,
        name: "Adidas Victory League Natural Spray 75ml.",
        category: "men personal care",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Adidas/Adidas Victory League Natural Spray 75ml.jpeg",
        description: "The Adidas Victory League Natural Spray 75ml is a woody, amber-scented body deodorant for men. It is available for purchase from several online retailers and is often praised for its pleasant, if not long-lasting, fragrance.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Adidas',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4200,
        name: "Femfresh Sensitive Wash 250ml",
        category: "women personal care",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x740px-Sensitive-Wash.jpg",
        description: "The Femfresh Sensitive Wash 250ml is a fragrance-free, soap-free, and hypoallergenic intimate wash formulated for sensitive skin. The gentle, pH-balanced formula is designed to cleanse the external intimate area without causing irritation.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4201,
        name: "Femfresh Daily Deodorant 75g ",
        category: "women personal care",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x433px-Final.jpg",
        description: "The Femfresh Daily Deodorant 75g is a delicate, talc-free mist formulated to provide long-lasting freshness for the intimate area. The gentle spray contains moisturizing silk and calendula extracts to help keep skin feeling soft and comfortable. It is clinically tested by both dermatologists and gynecologists and is suitable for daily use.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4202,
        name: "Femfresh Intimate Wipes 10's ",
        category: "women personal care",
        price: 600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x740px-Intimate-Wipes-10pk.jpg",
        description: "The Femfresh Intimate Wipes 10's are a pack of travel-sized, pH-balanced wipes for on-the-go intimate hygiene. They are enriched with aloe vera and calendula extracts for a gentle, soothing, and fresh feeling.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4203,
        name: "Femfresh Daily Powder 100g",
        category: "women personal care",
        price: 529,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x433px-Final2.jpg",
        description: "The Femfresh Daily Powder is a talc-free, pH-balanced powder designed for daily feminine intimate hygiene. It is formulated with cornstarch to absorb moisture, reduce friction, and provide a fresh, dry feeling.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4204,
        name: " Femfresh Daily Wash 250ml ",
        category: "women personal care",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x740px-Daily-Wash.jpg",
        description: "Femfresh Daily Intimate Wash 250ml is a soap-free, pH-balanced cleanser designed for the external intimate area. It contains natural ingredients, such as aloe vera and calendula extracts, to soothe and hydrate sensitive skin. The product is dermatologically and gynecologically tested.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4205,
        name: "Femfresh Intimate Wipes 20's ",
        category: "women personal care",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x740px-Intimate-Wipes-20pk.jpg",
        description: "The Femfresh Intimate Wipes 20's are a pack of travel-sized, pH-balanced wipes for on-the-go intimate hygiene. They are enriched with aloe vera and calendula extracts for a gentle, soothing, and fresh feeling.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4205,
        name: "Femfresh Sensitive Wipes 20's ",
        category: "women personal care",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x740px-Sensitive-Wipes.jpg",
        description: "The Femfresh sensitive Wipes 20's are a pack of travel-sized, pH-balanced wipes for on-the-go intimate hygiene. They are enriched with aloe vera and calendula extracts for a gentle, soothing, and fresh feeling.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4206,
        name: "Femfresh Soothing Wash 250ml ",
        category: "women personal care",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/CHD15129-Femfresh-Website-Assets-550x740px-Soothing-Wash.jpg",
        description: "Femfresh Ultimate Care Soothing Wash 250ml is a pH-balanced, soap-free intimate wash formulated for sensitive skin. It contains a probiotic complex along with cranberry and cornflower extracts to help soothe, hydrate, and protect the intimate area from irritation and discomfort. It is designed for external use to help maintain the natural vaginal balance",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4207,
        name: "Femfresh Active Wash 250ml ",
        category: "women personal care",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Femfresh/femfreshactive_740.jpg",
        description: "Femfresh Active Wash 250ml is an intimate wash designed for daily use, specifically for active individuals who want extra freshness. The formula includes a MultiActif complex with silver ions, ginseng extract, and antioxidants, intended to provide up to 12 hours of freshness.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Femfresh',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4208,
        name: "Dettol Soap Cool  90gm 6s ",
        category: "soaps and cleansers",
        price: 900,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Dettol Soap Cool  90gm 6s.JPG",
        description: "Dettol Soap is a bar known for its anti-bacterial agents yet gentle with a variety of fresh fragrances added to its moisturizing action. Perfect for promoting personal hygiene and creating radiant, beautiful and smooth skin.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Dettol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4209,
        name: "Dettol Soap Cool 175g ",
        category: "soaps and cleansers",
        price: 160,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Dettol Soap Cool 175g.JPG",
        description: "Dettol Soap is a bar known for its anti-bacterial agents yet gentle with a variety of fresh fragrances added to its moisturizing action. Perfect for promoting personal hygiene and creating radiant, beautiful and smooth skin.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Dettol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4210,
        name: "Dettol Soap Even Tone  90gm 6s",
        category: "soaps and cleansers",
        price: 870,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Dettol Soap Even Tone  90gm 6s.JPG",
        description: "Dettol Soap is a bar known for its anti-bacterial agents yet gentle with a variety of fresh fragrances added to its moisturizing action. Perfect for promoting personal hygiene and creating radiant, beautiful and smooth skin.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Dettol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4211,
        name: "Dettol Soap Skin care 90gm 6s",
        category: "soaps and cleansers",
        price: 870,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Dettol Soap Skin care 90gm 6s.JPG",
        description: "Dettol Soap is a bar known for its anti-bacterial agents yet gentle with a variety of fresh fragrances added to its moisturizing action. Perfect for promoting personal hygiene and creating radiant, beautiful and smooth skin.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Dettol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4211,
        name: "Dettol Soap Skin care 90gm 6s",
        category: "soaps and cleansers",
        price: 870,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Dettol Soap Skin care 90gm 6s.JPG",
        description: "Dettol Soap is a bar known for its anti-bacterial agents yet gentle with a variety of fresh fragrances added to its moisturizing action. Perfect for promoting personal hygiene and creating radiant, beautiful and smooth skin.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Dettol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4212,
        name: "Epimol B Baby & Junior Cream 150ml ",
        category: "babycare",
        price: 530,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/2b7c0725-2add-478d-b6e5-3675a83cf619-430x323.jpg.webp",
        description: "Epimol-B Baby/Junior Cream 150ml is a gentle, fragrance-free, and colorant-free moisturizer designed for babies, children, and adults with dry, sensitive skin. Enriched with 10% glycerin, it effectively hydrates and soothes the skin, providing relief from dryness, eczema, and psoriasis.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4213,
        name: "Epimol-B-Baby-junior-cream ",
        category: "babycare",
        price: 530,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Epimol-b-baby-junior-cream-430x471.jpg.webp",
        description: "Epimol-B Baby/Junior Cream 450ml is a gentle, fragrance-free, and colorant-free moisturizer specifically formulated for delicate and sensitive skin. Enriched with 10% glycerin, it provides intense hydration and long-lasting relief from dryness and itchiness associated with eczema and psoriasis. Suitable for babies, children, and adults, this cream helps restore and maintain the skin’s natural barrier, promoting overall skin health and comfort.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4213,
        name: "Epimol-B-Baby-junior-cream ",
        category: "babycare",
        price: 530,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Epimol-b-baby-junior-cream-430x471.jpg.webp",
        description: "Epimol-B Baby/Junior Cream 450ml is a gentle, fragrance-free, and colorant-free moisturizer specifically formulated for delicate and sensitive skin. Enriched with 10% glycerin, it provides intense hydration and long-lasting relief from dryness and itchiness associated with eczema and psoriasis. Suitable for babies, children, and adults, this cream helps restore and maintain the skin’s natural barrier, promoting overall skin health and comfort.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4214,
        name: "Epimol-B-Plus-400ml",
        category: "skincare",
        price: 530,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Epimol-B-Plus-400ml-Cream-2-430x287.jpg.webp",
        description: "Epimol-B Baby Junior Cream 450ml is a gentle, fragrance-free, and colorant-free moisturizer specifically formulated for delicate and sensitive skin. Enriched with 10% glycerin, it provides intense hydration and long-lasting relief from dryness and itchiness associated with eczema and psoriasis. Suitable for babies, children, and adults, this cream helps restore and maintain the skin’s natural barrier, promoting overall skin health and comfort.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
        {
        id: 4215,
        name: "Epimol-B-Plus-400ml",
        category: "skincare",
        price: 530,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Epimol-B-Plus-400ml-Cream1-1-430x445.jpg.webp",
        description: "Epimol-B-Plus-400ml is a gentle, fragrance-free, and colorant-free moisturizer specifically formulated for delicate and sensitive skin. Enriched with 10% glycerin, it provides intense hydration and long-lasting relief from dryness and itchiness associated with eczema and psoriasis. Suitable for babies, children, and adults, this cream helps restore and maintain the skin’s natural barrier, promoting overall skin health and comfort.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4216,
        name: "Epimol-E Cleanser Bar 100g",
        category: "skincare",
        price: 530,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Epimol-E-Cleanser-Bar-100g-1-430x430.jpg.webp",
        description: "The Epimol-E Cleanser Bar 100g is a gentle, moisturizing cleanser designed for dry and sensitive skin, including conditions like eczema and psoriasis. It is formulated with glycerin and vitamin E to provide hydration and promote skin healing.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 4217,
        name: "Epimol-E Cleanser Bar 100g",
        category: "skincare",
        price: 810,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Soaps and Shampoos/Epimol-E-Cleanser-Bar-100g-1-430x430.jpg.webp",
        description: "The Epimol-E Cleanser Bar 100g is a gentle, moisturizing cleanser designed for dry and sensitive skin, including conditions like eczema and psoriasis. It is formulated with glycerin and vitamin E to provide hydration and promote skin healing.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Epimol',
        badge: 'new',
        features: [
      '',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    
     {
        id: 3300,
        name: "Centrum Conception 30's",
        category: "supplements",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078779_A_1.png",
        description: "Centrum Conception is a daily multivitamin and multimineral supplement designed for women trying to conceive. It contains 400μg of folic acid, which is crucial for supporting the development of a baby's brain and spinal cord and is recommended for at least one month before and up to three months after conception. The supplement also includes zinc to support fertility and reproduction, vitamins C and D for immune support, and high levels of iron and vitamin E. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'sale',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3301,
        name: "Centrum Men 50+ Food Supplements 30's",
        category: "supplements",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078780_A_1.png",
        description: "Centrum Men 50+ is a daily multivitamin-mineral supplement formulated to support the specific health needs of men over 50, including heart and eye health, energy metabolism, and immune function. It provides a blend of vitamins and minerals like selenium, zinc, and B vitamins, along with lutein and lycopene, to help fill nutritional gaps and support vitality.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3302,
        name: "Centrum Advance 50+ 100's",
        category: "supplements",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078793_A_1.png",
        description: "Centrum Advance 50+ 100's is a daily multivitamin and multimineral supplement specifically formulated to support the nutritional needs of adults aged 50 and over. It contains 24 key vitamins and minerals designed to help fill nutritional gaps in your diet as you age. The tablets are film-coated and easy to swallow.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3303,
        name: "Centrum Advance 50+ 30's",
        category: "supplements",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078794_A_1.png",
        description: "Centrum Advance 50+ 100's is a daily multivitamin and multimineral supplement specifically formulated to support the nutritional needs of adults aged 50 and over. It contains 24 key vitamins and minerals designed to help fill nutritional gaps in your diet as you age. The tablets are film-coated and easy to swallow.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3304,
        name: "Centrum Advance 50+ 60's",
        category: "supplements",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078796_A_1.png",
        description: "Centrum Advance 50+ 60's is a daily multivitamin and multimineral supplement specifically formulated to support the nutritional needs of adults aged 50 and over. It contains 24 key vitamins and minerals designed to help fill nutritional gaps in your diet as you age. The tablets are film-coated and easy to swallow.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3305,
        name: "Centrum Women Tabs 60's",
        category: "supplements",
        price: 2800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078800_A_1.png",
        description: " Centrum Women 60's multivitamins are specially formulated for adult women under 50 to support their daily nutritional needs. The tablets contain a blend of 24 key vitamins and minerals in a daily dose of one tablet. The formula is free from sugar, gluten, lactose, nuts, and wheat.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3306,
        name: "Centrum Women Tabs 30's",
        category: "supplements",
        price: 2800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078801_A_1.png",
        description: " Centrum Women 30's multivitamins are specially formulated for adult women under 50 to support their daily nutritional needs. The tablets contain a blend of 24 key vitamins and minerals in a daily dose of one tablet. The formula is free from sugar, gluten, lactose, nuts, and wheat.",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3307,
        name: "Centrum Women 50+ 30's",
        category: "supplements",
        price: 2330,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078802_A_1.png",
        description: "Centrum Women 50+ 30's is a complete multivitamin and multimineral supplement for women over 50, designed to support energy, bone strength, hormonal activity, and immune function. It contains essential nutrients like high levels of Vitamin D3 and Calcium for bones, B vitamins for energy and hormonal activity, and vitamins C and Zinc for immune support, along with biotin and selenium for skin, hair, and nails. The tablets are easy to swallow and are free from wheat, gluten, and sugar.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3308,
        name: "Centrum Pregnancy +DHA Omega-3 Tablets+Capsules 30's",
        category: "supplements",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/078806_A_1.png",
        description: "The Centrum Pregnancy + DHA Omega-3 is a multivitamin and supplement designed to provide nutritional support for pregnant women. The product comes as a 30-day supply, consisting of 30 tablets and 30 capsules ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3309,
        name: "Centrum Mobility & Vitality Effervescent Tablets-Cola Flavour 10's",
        category: "supplements",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/Cola_1_vp1YTzJ-550x550 (1).jpg",
        description: " Centrum Effervescent Tablets are formulated with essential vitamins and minerals to support your daily energy, vitality, and overall wellness. Enriched with Vitamins B6 and C for energy support and Calcium and Vitamin D for strong bones and healthy muscles, these tablets offer a refreshing and easy-to-take effervescent format with multiple flavors. Backed by 40 years of nutritional science, Centrum is the #1 recommended multivitamin brand worldwide, now available in a convenient 10-tablet pack at an affordable price. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3310,
        name: "Centrum Mobility & Vitality Effervescent Tablets-Mango Flavour 10's",
        category: "supplements",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/MangoFlavour_JmJG1rQ (1)-1000x1000.jpg",
        description: " Centrum Effervescent Tablets are formulated with essential vitamins and minerals to support your daily energy, vitality, and overall wellness. Enriched with Vitamins B6 and C for energy support and Calcium and Vitamin D for strong bones and healthy muscles, these tablets offer a refreshing and easy-to-take effervescent format with multiple flavors. Backed by 40 years of nutritional science, Centrum is the #1 recommended multivitamin brand worldwide, now available in a convenient 10-tablet pack at an affordable price. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3311,
        name: "Centrum Mobility & Vitality Effervescent Tablets-Orange Flavour 10's",
        category: "supplements",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/OrangeFlavour_XGtlQ0V-550x550 (1).jpg",
        description: " Centrum Effervescent Tablets are formulated with essential vitamins and minerals to support your daily energy, vitality, and overall wellness. Enriched with Vitamins B6 and C for energy support and Calcium and Vitamin D for strong bones and healthy muscles, these tablets offer a refreshing and easy-to-take effervescent format with multiple flavors. Backed by 40 years of nutritional science, Centrum is the #1 recommended multivitamin brand worldwide, now available in a convenient 10-tablet pack at an affordable price. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 3312,
        name: "Centrum Mobility & Vitality Effervescent Tablets-Lemon Flavour 10's",
        category: "supplements",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/LemonFlavour_adspGzl (1)-550x550.jpg",
        description: " Centrum Effervescent Tablets are formulated with essential vitamins and minerals to support your daily energy, vitality, and overall wellness. Enriched with Vitamins B6 and C for energy support and Calcium and Vitamin D for strong bones and healthy muscles, these tablets offer a refreshing and easy-to-take effervescent format with multiple flavors. Backed by 40 years of nutritional science, Centrum is the #1 recommended multivitamin brand worldwide, now available in a convenient 10-tablet pack at an affordable price. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Centrum',
        badge: 'new',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    
  {
        id: 1800,
        name: "Always Discreet for Sensitive Skin Heavy Pads-5 Drops 34's",
        category: "menstrual care",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/80821090_ALW-DSCR-3_34-M2P-HVYLG-PAD-3.2X-SENS_PI01.png",
        description: "Always Discreet for Sensitive Skin Heavy Pads provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'ALWAYS',
        badge: 'LEAK-PROOF',
        features: [
      'Free from artificial colors, GMOs, and preservatives',
      'Rich in essential vitamins and antioxidants',
      'Suitable for vegetarians and gluten-free diets',
      'Manufactured under strict quality and safety standards',
      'Backed by scientific research for proven efficacy',
      'Convenient once-a-day formula for busy lifestyles'],
    },
    {
        id: 1801,
        name: "Always Discreet Boutique Skin Moderate Pads-4 Drops 144's",
        category: "menstrual care",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/80821093_ALW-DSCR-1_144-BOUT-M1-MOD-PAD-SIOC_PI01.png",
        description: " Provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'ALWAYS',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1811,
        name: "O.B. Original Non-Applicator Tampons Multipack 40's",
        category: "menstrual care",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Tampons/OBMultipack-1.jpg",
        description: " Provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'O.B',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1812,
        name: "O.B. Original Regular Non-Applicator Tampons 40's",
        category: "menstrual care",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Tampons/OBRegular-1.jpg",
        description: " o.b. Original Regular Non-Applicator Tampons 40's are a discreet, compact, and environmentally friendly feminine hygiene product designed for medium flow. The tampons are inserted digitally and are free from fragrances, elemental chlorine, and applicator waste. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'O.B',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1813,
        name: "O.B. Original Super Non-Applicator Tampons 40's",
        category: "menstrual care",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Tampons/OBSuper-1.jpg",
        description: " O.B. Original Super Non-Applicator Tampons 40's are a discreet, compact, and environmentally friendly feminine hygiene product designed for medium flow. The tampons are inserted digitally and are free from fragrances, elemental chlorine, and applicator waste. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'O.B',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1814,
        name: "O.B. Original Super Plus Non-Applicator Tampons 40's",
        category: "menstrual care",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Tampons/OBSuperPlus-1.jpg",
        description: " O.B. Original Super Non-Applicator Tampons 40's are a discreet, compact, and environmentally friendly feminine hygiene product designed for medium flow. The tampons are inserted digitally and are free from fragrances, elemental chlorine, and applicator waste. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'O.B',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1815,
        name: "O.B. Original Ultra Non-Applicator Tampons 40's",
        category: "menstrual care",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Tampons/OBUltra-1 (1).jpg",
        description: " O.B. Original Ultra Non-Applicator Tampons 40's are a discreet, compact, and environmentally friendly feminine hygiene product designed for medium flow. The tampons are inserted digitally and are free from fragrances, elemental chlorine, and applicator waste. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'O.B',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1801,
        name: "Always Discreet Boutique Skin Moderate Pads-4 Drops 144's",
        category: "menstrual care",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/80821093_ALW-DSCR-1_144-BOUT-M1-MOD-PAD-SIOC_PI01.png",
        description: " Provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'ALWAYS',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1802,
        name: "Always Discreet Postpartum Pads-57 Pads",
        category: "menstrual care",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/00030772121627_C1N1.png",
        description: "provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'ALWAYS',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1803,
        name: "Always Discreet",
        category: "menstrual care",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/00030772184547_C1N1_1.png",
        description: "provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Always',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1804,
        name: "Always Discreet Extra Heavy Pads-6 Drops -28Pads",
        category: "menstrual care",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/00037000738046_C7N1.png",
        description: "provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'ALWAYS',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
        {
        id: 1805,
        name: "Always Discreet",
        category: "menstrual care",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/00037000810223_C1N1.png",
        description: "provide gentle, reliable protection for bladder leaks, featuring a soft, dermatologically tested design made without parabens, dyes, latex, or fragrances. The RapidDry layered core locks in liquid, turning it to gel to prevent moisture buildup and odor, offering up to 100% leak-free protection with a discreet and flexible fit for sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'ALWAYS',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
     {
        id: 1900,
        name: "Cantu Guava Scalp Exfoliating Pre-Clense Treatment 100ml",
        category: "haircare",
        price: 1470,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-60990045001746695874.jpeg",
        description: "The Cantu Guava Pre-Cleanse Treatment, also known as the Cantu Guava & Ginger Scalp Exfoliating Pre-Poo Treatment, is a product designed for use before shampooing. It helps to exfoliate the scalp, remove buildup, and soothe irritation, making it particularly beneficial for curly, coily, and wavy hair types",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1901,
        name: "Cantu For Kids Styling Castard 227g ",
        category: "haircare",
        price: 1100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-2190462683001746697746.jpeg",
        description: "The Cantu Care For Kids Styling Custard is a gentle styling cream designed for children with textured hair, including fragile curls, coils, and waves. Formulated with shea butter, coconut oil, and honey, it helps to moisturize, define, and control frizz.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
        {
        id: 1902,
        name: "Cantu Avocado Hydrating Mousse 248ml",
        category: "haircare",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-14580814195001746690328.jpeg",
        description: "The Cantu Avocado Hydrating Mousse is a lightweight styling mousse formulated with a blend of avocado oil, flaxseed oil, and honey to define and moisturize curls without leaving them crunchy or sticky. It's designed to provide a soft, lasting hold and is free from harsh ingredients like sulfates, silicones, and parabens",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
  {
        id: 1903,
        name: "Cantu Long Satin Lined Cap ",
        category: "haircare",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-16080554124001747179010.png",
        description: "The Cantu Long Satin Lined Cap is designed to protect braids, twists, and other longer protective hairstyles by minimizing friction and preserving moisture. It is available under different names, including the Cantu Braid Bonnet Classic and the Cantu Satin Sleep Tie Bonnet.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1904,
        name: "Cantu Guava Scalp Relief Shampoo 400ml",
        category: "haircare",
        price: 1220,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-17180002446001746696223.jpeg",
        description: "The Cantu Guava Scalp Relief Shampoo, 400ml is a clarifying and soothing anti-dandruff shampoo designed for all hair types and textures, including curly, coily, and wavy hair. It is formulated to help relieve an irritated, itchy, and dry scalp",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    
    {
        id: 1905,
        name: "Cantu Shea Butter Strengthening Treatment 173g",
        category: "haircare",
        price: 1290,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-22350443032001746630252.jpeg",
        description: "Shea Butter infused deep penetrating conditioning treatment is made with pure shea butter and other natural oils to stop and mend breakage, repair split ends, and add manageability and shine with every application. When used daily, Cantu Leave-In Conditioning Repair Cream helps promote stronger, healthier hair. Great for: relaxed, texturized, colored & permed hair.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
        {
        id: 1906,
        name: "Cantu Shea BUtter Leave-in Conditioning Lotion 284g",
        category: "haircare",
        price: 1290,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-22620222458001746628906.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
      {
        id: 1907,
        name: "Cantu Complete Coditioning Co-Wash 283g ",
        category: "haircare",
        price: 1990,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-29530931294001746623204.jpeg",
        description: "The Cantu Shea Butter Complete Conditioning Co-Wash 283g is a creamy, no-lather cleansing conditioner formulated for natural hair types, including curly, coily, and wavy hair. It's designed to gently remove buildup while moisturizing your hair and scalp with a blend of natural ingredients. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1908,
        name: "Cantu Moisturizing Curl Activator Cream 139ml ",
        category: "haircare",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-33100980358001747170833.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1909,
        name: "Cantu Leave-In Conditioner For Kids 239g",
        category: "haircare",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-33990551323001746698258.jpeg",
        description: "Cantu Care for Kids Leave-In Conditioner is a gentle, leave-in product formulated to deeply condition and moisturize children's fragile coils, curls, and waves. Infused with shea butter, coconut oil, and honey, it helps reduce frizz, minimizes breakage, and improves hair manageability without using harsh ingredients like sulfates, parabens, or silicones. To use, apply a generous amount to damp hair, working from the ends to the roots, and comb through for even distribution, then do not rinse. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
     {
        id: 1910,
        name: "Cantu Guava Treatment Serum- Scalp Nourishing- 118ml  ",
        category: "haircare",
        price: 1490,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-34820353556001746695095.jpeg",
        description: "The Cantu Guava & Ginger Scalp Nourishing Treatment Serum is a lightweight, oil-based leave-in solution designed to hydrate and soothe a dry, itchy scalp. It is formulated with natural ingredients like guava, ginger, carrot oil, peppermint, and tea tree oil to relieve irritation, lock in moisture, and promote healthy hair growth.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1911,
        name: "Cantu Weightless Smoothing Shampoo- 400ml",
        category: "haircare",
        price: 1490,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-34860621746001752748903.png",
        description: "The Cantu Weightless Smoothing Shampoo is a lightweight, smoothing formula designed for waves and loose curls, but is suitable for all hair types, including fine hair. It is formulated with blue agave, shea butter, and natural oils to gently cleanse and moisturize hair without weighing it down.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1912,
        name: "Cantu Shea Butter Leave-In Conditioning Repair Cream -453g ",
        category: "haircare",
        price: 1290,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-36120974056001746629584.jpeg",
        description: "The Cantu Shea Butter Leave-In Conditioning Repair Cream is a deeply penetrating treatment formulated to moisturize and repair dry, damaged, or coarse hair. Infused with pure shea butter and natural oils, it helps mend breakage, repair split ends, and reduce frizz to promote stronger, healthier hair.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1913,
        name: "Cantu Shea Butter Deep Treatment Masque- 340g",
        category: "haircare",
        price: 1290,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-37820192146001746622604.jpeg",
        description: "The Cantu Shea Butter Deep Treatment Masque is an intensive hair treatment designed to repair and strengthen dry, damaged, and over-processed hair. Made with 100% pure shea butter, the 340g masque works by deeply penetrating the hair shaft to boost moisture and increase elasticity, which helps reduce breakage. The formula is made without harsh ingredients like sulfates, silicones, and parabens",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: 'best seller',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
        {
        id: 1914,
        name: "Cantu  Shea Butter Hydrating Leave Conditioning Mist-237ml ",
        category: "haircare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-42060212399001746629845.jpeg",
        description: "t instantly shines, hydrates and conditions deprived hair. It is made with pure shea butter to replace vital moisture, revealing stronger, healthier hair with a natural shine. Cantu Hydrating Leave-In Conditioning Mist detangles to reduce breakage, prevents frizz and flyaways. Cantu Hydrating Leave-in Conditioning Mist instantly hydrates and is perfect for use on relaxed, texturized, colored, and permed hair. It reveals stronger healthier-looking hair when used daily.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: 'best',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
     {
        id: 1915,
        name: "Cantu Shea Butter Sulfate-Free Cleansing Cream SHAMPOO-400ml",
        category: "haircare",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-46260110860001746546949.jpeg",
        description: "The Cantu Shea Butter Sulfate-Free Cleansing Cream Shampoo 400ml is formulated with pure shea butter and other ingredients to gently cleanse hair, remove heavy product buildup, and reduce breakage. It is particularly effective for natural hair textures, including curly, coily, and wavy hair.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1916,
        name: "Cantu-Strengthening  Biotin Infused Hair & Scalp Oil-59ml",
        category: "haircare",
        price: 2450,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-49300466289001746720992.jpeg",
        description: "The Cantu Strengthening Biotin-Infused Hair & Scalp Oil (59ml) is a lightweight oil designed to nourish the scalp, strengthen strands, and promote healthy hair growth. It is made with 99% naturally derived ingredients and is free from harsh chemicals like parabens, silicones, and mineral oil.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1917,
        name: "Cantu Shea Butter Coconut Oil Shine & Hold Mist-237ml",
        category: "haircare",
        price: 1290,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-50710276431001746627970.jpeg",
        description: "The Cantu Shea Butter Coconut Oil Shine & Hold Mist is a lightweight, moisturizing spray designed to combat frizz and add lasting shine to natural hair. It is formulated with pure shea butter and coconut oil, along with other nourishing ingredients.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1918,
        name: "Cantu Shea Butter Hair Dressing POMADE-113g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-51520265949001746630027.jpeg",
        description: "The Cantu Shea Butter Hair Dressing Pomade (113g) is a styling product formulated with pure shea butter to add moisture, shine, and control for various hairstyles. It is suitable for relaxed, texturized, colored, and permed hair and can be used to define curls, smooth edges, and prevent frizz.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1919,
        name: "Cantu Shea Butter Flexible Hold Moisture Retention Styling Gel-524g ",
        category: "haircare",
        price: 950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-51900539118001746525993.jpeg",
        description: "The Cantu Shea Butter Flexible Hold Moisture Retention Styling Gel is a styling gel formulated to provide a flexible hold for curly, coily, and wavy hair. It is made with pure shea butter and infused with flaxseed and olive oil to help hydrate and nourish hair while styling",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1920,
        name: "Cantu For Men Cream Pomade-227g ",
        category: "haircare",
        price: 1550,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-57390750538001746699080.jpeg",
        description: "The Cantu For Men Cream Pomade formulated to provide a flexible hold for curly, coily, and wavy hair. It is made with pure shea butter and infused with flaxseed and olive oil to help hydrate and nourish hair while styling",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1921,
        name: "Cantu Scalp Relief Guava Coditioner-400ml ",
        category: "haircare",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-62160963944001746692219.jpeg",
        description: "The Cantu For Men Cream Pomade formulated to provide a flexible hold for curly, coily, and wavy hair. It is made with pure shea butter and infused with flaxseed and olive oil to help hydrate and nourish hair while styling",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1922,
        name: "Cantu Protective Styles Daily Oil Drops With Tea Tree Oil-59ml ",
        category: "haircare",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-63110007060001746184086.png",
        description: "The Cantu For Men Cream Pomade formulated to provide a flexible hold for curly, coily, and wavy hair. It is made with pure shea butter and infused with flaxseed and olive oil to help hydrate and nourish hair while styling",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1923,
        name: "Cantu Avocado Hydrating Conditioner-400ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-63930808089001746691820.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1924,
        name: "Cantu For Kids Tear Free Nourishing Shampoo-473ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-64480277401001747176263.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1925,
        name: "Cantu Shea Butter For Natural Hair Deep Nourishing Hair and Scalp Masque-42g",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-67910109226001746543594.jpeg",
        description: "",
        rating: 4.7,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1926,
        name: "Cantu Avocado Hydrating Shampoo-400ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-67960822239001746691998.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1927,
        name: "Cantu Shea Butter Sulfate-Free Cleansing Cream Shampoo-709g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-69130062261001747045851.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1928,
        name: "Cantu Avocado Hydrating Repair Leave-IN Cream-340g ",
        category: "haircare",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-69850054448001746690767.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1929,
        name: "Cantu For Kids Curl Refresher-237ml ",
        category: "haircare",
        price: 1400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-73250075835001746697195.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1930,
        name: "Cantu Shea Butter Daily Oil Moisturizer-384ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-75030673821001746630520.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1931,
        name: "Cantu Shea Butter Thermal Shield Heat Protectant-151ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-75400483130001746628489.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1932,
        name: "Cantu Weightless Smoothing Conditioner-400ml ",
        category: "haircare",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-75820382861001752748996.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },

    {
        id: 1932,
        name: "Cantu Guava Protein Masque-340g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-77660621954001746695493.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    
    {
        id: 1933,
        name: "Cantu For Kids Curling Cream-502ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-78460229248001747305860.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1932,
        name: "Cantu Avocado Hydrating Curling Cream-340g ",
        category: "haircare",
        price: 1790,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-80200821659001746691269.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1933,
        name: "Cantu Shea Butter Sulfate Free Hydrating Cream Conditioner- 39ml  ",
        category: "haircare",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-82420227094001747171180.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1934,
        name: "Cantu Shea Butter Coconut Curling Cream-709g ",
        category: "haircare",
        price: 1700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-85210077819001746543968.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1935,
        name: "Cantu Shea Butter Leave-In Conditioning Repair Cream-57g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-88570215896001747170541.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1936,
        name: "Cantu Shea Butter Moisturizing Cream Shampoo-400ml",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-89340279170001746629330.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1937,
        name: "Cantu Shea Butter Wave Whip Curling Mousse-248ml ",
        category: "haircare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-89950010986001746545162.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1938,
        name: "Cantu Shea Butter Leave-In Conditioning Cream-340g ",
        category: "haircare",
        price: 1390,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-91340778800001746618534.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1939,
        name: "Cantu Shea Butter Oil Sheen Deep Conditioning Spray-283g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-92360526587001746629043.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1940,
        name: "Cantu Weightless Smooth Hold GEL-295ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m-97710630454001746174063.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1941,
        name: "Cantu Hydrating Lightweight Hair Milk-355ml",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m3440115441001746689977.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1942,
        name: "Cantu Shea Butter Flexible Hold Strengthening Styling Gel-524g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m5370367594001746523520.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1943,
        name: " Cantu Shea Butter Curl Activator Cream-355ml",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m5650995830001746616630.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1944,
        name: "Cantu Protective Styles By Angela Braiding and Twisting Gel-227g ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m6520665644001746180457.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
     {
        id: 1945,
        name: "Cantu Protective Styles By Angela Hair Bath & Cleanser-296ml  ",
        category: "haircare",
        price: 1560,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m13320587638001746185171.png",
        description: "",
        rating: 4.9,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
     {
        id: 1946,
        name: "Cantu Shea Butter Define & Shine Custard ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m15560096895001746622267.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1948,
        name: "Cantu Avocado Hydrating Curl Activator-355ml ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m16010452862001746691604.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1949,
        name: "Cantu For Kids Leave-IN Conditioner-283g ",
        category: "haircare",
        price: 1400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m21800568631001747309470.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1950,
        name: "Cantu Shea Butter Moisturizing Twist, Loc & Curl Gel",
        category: "haircare",
        price: 1750,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m26170773232001746613097.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1951,
        name: "Cantu Protective Styles By Angela Conditioning Detangler-237 ",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m27910423859001746183449.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 1952,
        name: "Cantu Shea Butter Dry Denny Moisture Seal Gel Oil For Natural Hair-142g",
        category: "haircare",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Hair Care/Cuntu All/dupe-m29170027897001746621971.jpeg",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cantu',
        badge: '',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2100,
        name: "Zaron Skin Regenerating Hydrating Serum-32ml",
        category: "cosmetics",
        price: 3550,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cosmetics/alt-product-52-1725058390027.webp",
        description: "The Zaron Skin Regenerating Hydrating Serum-32ml is a lightweight, moisturizing serum designed to hydrate the skin, improve texture, and enhance radiance. It is formulated with key ingredients to attract and lock in moisture, regenerate skin cells, and offer antioxidant protection.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Zaron',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',
      'Free from fragrances and harsh chemicals'],
    },
    
    {
        id: 2200,
        name: "Zecuf Cough Lozanges Herbal 20's",
        category: "cough and cold",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya_01-800x638.png",
        description: "Zecuf Herbal Cough Lozenges are a herbal remedy used for symptomatic relief of coughs, hoarseness, and sore throats. They are available in a variety of flavors and formulations, including sugar-free and center-filled options.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
      
    },
    {
        id: 2201,
        name: "Zecuf Herbal Cough Lozanges-Orange 20's",
        category: "cough and cold",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya_02-800x638.png",
        description: "Zecuf Herbal Cough Lozenges are a herbal remedy used for symptomatic relief of coughs, hoarseness, and sore throats. They are available in a variety of flavors and formulations, including sugar-free and center-filled options.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2202,
        name: "Zecuf Herbal Cough Lozanges-Raspberry 20's",
        category: "cough and cold",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya_03-800x637.png",
        description: "Zecuf Herbal Cough Lozenges Raspberry are a herbal remedy used for symptomatic relief of coughs, hoarseness, and sore throats. They are available in a variety of flavors and formulations, including sugar-free and center-filled options.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2203,
        name: "Zecuf Herbal Cough Lozanges-Raspberry 20's",
        category: "cough and cold",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya_04-800x637.png",
        description: "Zecuf Herbal Cough Lozenges Lemon are a herbal remedy used for symptomatic relief of coughs, hoarseness, and sore throats. They are available in a variety of flavors and formulations, including sugar-free and center-filled options.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2204,
        name: "Zecuf Herbal Cough Lozanges-Strawberry 20's",
        category: "cough and cold",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya_05-800x638.png",
        description: "Zecuf Herbal Cough Lozenges Strawberry are a herbal remedy used for symptomatic relief of coughs, hoarseness, and sore throats. They are available in a variety of flavors and formulations, including sugar-free and center-filled options.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2205,
        name: "Zecuf Herbal Cough Lozanges-Pineapple 20's",
        category: "cough and cold",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya_06-800x638.png",
        description: "Zecuf Herbal Cough Lozenges Strawberry are a herbal remedy used for symptomatic relief of coughs, hoarseness, and sore throats. They are available in a variety of flavors and formulations, including sugar-free and center-filled options.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2206,
        name: "Zecuf Herbal Cough Remedy Syrup-100ml",
        category: "cough and cold",
        price: 330,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Zecuf All/Kenya-05.png",
        description: "The Zecuf Herbal Cough Remedy Syrup is a 100ml cough syrup made from a blend of natural herbs to treat various types of coughs in adults and children. It is an Ayurvedic formula that is alcohol-free and non-drowsy.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Zecuf',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2207,
        name: "Ambrox Expectorant Syrup-100ml",
        category: "cough and cold",
        price: 330,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/ambrox_b78a7366-b5bf-4b1c-b444-6c0f92b0293a (1).jpg",
        description: "Ambrox is a brand of expectorant syrup containing ambroxol, a mucolytic agent that helps thin and loosen mucus in the airways. This makes it easier to cough up and clear out phlegm, providing relief for productive (chesty) coughs associated with respiratory conditions. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Ascoril',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2208,
        name: "Ascoril Dry Cough & Cold Syrup 100ml",
        category: "cough and cold",
        price: 330,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Ascoril Dry Cough & Cold Syrup 100ml.jpg",
        description: " Ascoril is the brand name for a line of cough syrups produced by Glenmark Pharmaceuticals. The specific ingredients, and thus the use, can differ depending on the type of Ascoril syrup. It is important to note that you should always consult a doctor before taking Ascoril or any new medication",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Ascoril',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2209,
        name: "Ascoril Dry Cough & Cold Syrup 100ml",
        category: "cough and cold",
        price: 362,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Ascoril Expectorant 100ml.JPG",
        description: " Ascoril is the brand name for a line of cough syrups produced by Glenmark Pharmaceuticals. The specific ingredients, and thus the use, can differ depending on the type of Ascoril syrup. It is important to note that you should always consult a doctor before taking Ascoril or any new medication",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Ascoril',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2210,
        name: "Ascoril Dry Cough & Cold Syrup 200ml",
        category: "cough and cold",
        price: 700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Ascoril Expectorant 200ml.JPG",
        description: " Ascoril is the brand name for a line of cough syrups produced by Glenmark Pharmaceuticals. The specific ingredients, and thus the use, can differ depending on the type of Ascoril syrup. It is important to note that you should always consult a doctor before taking Ascoril or any new medication",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Ascoril',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2211,
        name: "Benylin 4 Flu 200ml",
        category: "cough and cold",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin 4 Flu 200ml.jpg",
        description: " Ascoril is the brand name for a line of cough syrups produced by Glenmark Pharmaceuticals. The specific ingredients, and thus the use, can differ depending on the type of Ascoril syrup. It is important to note that you should always consult a doctor before taking Ascoril or any new medication",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Ascoril',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2212,
        name: "Benylin 4 Flu 200ml",
        category: "cough and cold",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin 4 Flu 200ml.jpg",
        description: " Benylin 4 Flu is an over-the-counter medicine designed to relieve the main symptoms of cold and flu, such as fever, congestion, body aches, and coughing. It is available in both liquid and tablet forms.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2213,
        name: "Benylin Dry Cough 200ml",
        category: "cough and cold",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin All/51623_benylin_dry_cough_updated_navy-en-ie.webp",
        description: " Benylin Dry Cough is an over-the-counter medicine designed to relieve the main symptoms of cold and flu, such as fever, congestion, body aches, and coughing. It is available in both liquid and tablet forms.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2214,
        name: "Benylin Phlegm Cough 200ml",
        category: "cough and cold",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin All/benylin_phlegm_cough-1-en-ie.webp",
        description: " Benylin Phlegm Cough is an over-the-counter medicine designed to relieve the main symptoms of cold and flu, such as fever, congestion, body aches, and coughing. It is available in both liquid and tablet forms.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2215,
        name: "Benylin 4 Flu Tablets 24's",
        category: "cough and cold",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin All/benylin-4-flu-tablets-en-ie.webp",
        description: " Benylin 4 Flu Tablets 24's is an over-the-counter medicine designed to relieve the main symptoms of cold and flu, such as fever, congestion, body aches, and coughing. It is available in both liquid and tablet forms.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
        {
        id: 2216,
        name: "Benylin Chesty Coughs Non-drowsy-125ml",
        category: "cough and cold",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin All/benylin-chesty-coughs-non-drowsy_1-en-ie.webp",
        description: " Benylin Chesty Coughs Non-drowsy-125ml is an over-the-counter medicine designed to relieve the main symptoms of cold and flu, such as fever, congestion, body aches, and coughing. It is available in both liquid and tablet forms.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2217,
        name: "Benylin Children's Chesty 6-12 Years-125ml",
        category: "cough and cold",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin All/benylin-childrens-chesty-en-ie.webp",
        description: "Benylin Children's Chesty Coughs (6-12 Years)-125ml is a sugar-free, strawberry-flavored oral syrup that provides relief for children's chesty coughs. It helps to loosen mucus and phlegm in the chest, making it easier for a child to cough them up and clear the airways. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2218,
        name: "Benylin Cough Medicine Syrup- 125ml",
        category: "cough and cold",
        price: 1200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Cold and Flu/Benylin All/benylin-cough-medicine-en-ie.webp",
        description: "Benylin is a brand of cough medicine that offers various syrup formulas to treat different types of coughs. The correct Benylin syrup for your needs will depend on the type of cough you have, such as dry and tickly or chesty with mucus ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Benylin',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from cough and throat irritation',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2300,
        name: "Fisherman's Friend Aniseed Menthol Flavour Lozenges-20's ",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71588_main.jpg",
        description: "Fishermans Friend strong traditional lozenges formulated with menthol temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2301,
        name: "Fisherman's Friend Original Menthol & Eucalyptus Flavour Lozenges-20's ",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71589_main.jpg",
        description: "Fishermans Friend strong traditional lozenges formulated with menthol temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2302,
        name: "Fisherman's Friend Mint Flavour Lozenges-20's ",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71592_main.jpg",
        description: "Fishermans Friend strong traditional lozenges formulated with mint temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2303,
        name: "Fisherman's Friend  Cherry Menthol Flavour Lozenges-20's ",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71593_main.jpg",
        description: "Fishermans Friend strong traditional lozenges formulated with mint temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2304,
        name: "Fisherman's Friend  Cherry Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71593_main.jpg",
        description: "Fishermans Friend Cherry are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2305,
        name: "Fisherman's Friend  BlackCurrant Sugar Free Menthol Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71594_main.jpg",
        description: "Fisherman's Friend  BlackCurrant Sugar Free Menthol are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2306,
        name: "Fisherman's Friend  Honey & Lemon Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/71595_main.jpg",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2307,
        name: "Fisherman's Friend Spear Mint Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/168962_main.jpg",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'new',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2308,
        name: "Fisherman's Friend Apple Cinamon Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/applecinnamon-package-280x200-crop-q90.png",
        description: "Fisherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2309,
        name: "Fisherman's Friend Grape Fruit Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/grapefruit-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    
    {
        id: 2310,
        name: "Fisherman's Friend Citrus Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/citrus-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2311,
        name: "Fisherman's Friend Laktritz Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/laktritz-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2312,
        name: "Fisherman's Friend Mandarin Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/mandarin-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2313,
        name: "Fisherman's Friend Mixed Berry Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/mixedberry-package-280x200-crop-50-50-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2314,
        name: "Fisherman's Friend Salbei Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/sage-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'sale',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2315,
        name: "Fisherman's Friend Salmiak Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/salmiak-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2316,
        name: "Fisherman's Friend Salmiak & Raspberry Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/salmiakraspberry-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2317,
        name: "Fisherman's Friend Tropical Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/tropical-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2318,
        name: "Fisherman's Friend Tropical Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/tropical-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2319,
        name: "Strepsils Honey & Lemon Flavour Lozanges-16's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Strepsils/RBHE_9300711074378-0__25739.jpg",
        description: "Strepsils Honey & Lemon Flavour Lozanges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Strepsils',
        badge: '',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2320,
        name: "Strepsils Anaesthetic Lozenges Menthol 36 Pack",
        category: "sore throat",
        price: 1850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Strepsils/Strepsils_Anaesthetic_Lozenges_Menthol_36_Pack-3__05415.jpg",
        description: "Strepsils Anaesthetic Lozenges Menthol are strong  lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Strepsils',
        badge: 'value',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2321,
        name: "Strepsils Extra Honey & Lemon Anaesthetic Lozenges 36's",
        category: "sore throat",
        price: 1850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Strepsils/Strepsils_Extra_Honey_and_Lemon_Fast_Numbing_Sore_Throat_Pain_Relief_with_Anaesthetic_Lozenges_36pk-0__38678.jpg",
        description: "Strepsils Extra Honey & Lemon Anaesthetic Lozenges 36's are strong  lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Strepsils',
        badge: 'value',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2322,
        name: "Strepsils Extra Honey & Lemon Anaesthetic Lozenges 36's",
        category: "sore throat",
        price: 1850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Strepsils/Strepsils_Extra_Honey_and_Lemon_Fast_Numbing_Sore_Throat_Pain_Relief_with_Anaesthetic_Lozenges_36pk-0__38678.jpg",
        description: "Strepsils Extra Honey & Lemon Anaesthetic Lozenges 36's are strong  lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Strepsils',
        badge: 'value',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    {
        id: 2318,
        name: "Fisherman's Friend Tropical Menthol Flavour Lozenges-20's",
        category: "sore throat",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Sore Throat/Fishermans Lozanges/tropical-package-280x200-crop-q90.png",
        description: "isherman's Friend  Honey & Lemon Menthol Flavour Lozenges are strong traditional lozenges formulated with  temporarily provides effective relief to occasional minor sore throat pain and cough due to minor throat and bronchial irritation occurring with the common cold or inhaled irritants. It also provides fast relief from nasal congestion. The Aniseed aroma in the product continues to inspire enthusiasm and fresh breath. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '2205',
        brand: 'Fishermans Friend',
        badge: 'in stock',
        features: [ 
          'Provides fast and long-lasting relief from sore throat',
          'Soothes and coats the throat for lasting comfort',
          'Gentle on the throat and suitable for daily use',
          'Formulated with natural ingredients for effective soothing',
          'Free from artificial colors, alcohol, and harsh chemicals'],
    },
    
    {
        id: 2401,
        name: "Nicorette Quickmist Nicotine 1mg cool berry MouthSpray-2X150 sprays",
        category: "Wellness & Lifestyle",
        price: 5000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/5be8c5bbbc53c1631a16e9e919945724678d6de5.webp",
        description: "The Nicorette Quickmist Nicotine Mouthspray-2X150 is a dual-pack of 1mg/spray nicotine mouthspray used for Nicotine Replacement Therapy (NRT). It is designed to provide rapid relief from nicotine cravings and withdrawal symptoms to help people quit or reduce smoking or vaping. The product is available in various flavors, such as Freshmint and Cool Berry.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2402,
        name: "Nicorette Quickmist Nicotine 1mg Freshmint MouthSpray-2X150 sprays",
        category: "Wellness & Lifestyle",
        price: 5000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/46e4a3debc97e907cad891aea211014cfcab8843.webp",
        description: "The Nicorette Quickmist Nicotine Mouthspray-2X150 is a dual-pack of 1mg/spray nicotine mouthspray used for Nicotine Replacement Therapy (NRT). It is designed to provide rapid relief from nicotine cravings and withdrawal symptoms to help people quit or reduce smoking or vaping. The product is available in various flavors, such as Freshmint and Cool Berry.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2403,
        name: "Nicorette Inhalator 15mg- 36 Cartridges",
        category: "Wellness & Lifestyle",
        price: 5000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/441310_Nicorette_Inhalator_15mg_36CT_PNG.webp",
        description: "The Nicorette Inhalator 15mg with 36 cartridges is a nicotine replacement therapy (NRT) device for adults and children over 12, designed to help reduce or quit smoking. It provides a dose of nicotine vapor to help manage cravings and withdrawal symptoms while mimicking the hand-to-mouth action of smoking. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2404,
        name: "Nicorette  Microtabs 2mg Sublingual Nicotine Tablets-100's",
        category: "Wellness & Lifestyle",
        price: 5000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/441310_Nicorette_Microtab_2mg_100CT_PNG.webp",
        description: "The Nicorette Microtabs 2mg Sublingual Nicotine Tablets-100's are a nicotine replacement therapy (NRT) used to relieve nicotine withdrawal symptoms and reduce cravings associated with quitting or cutting down on smoking. They are designed to dissolve discreetly under the tongue for rapid nicotine absorption ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2405,
        name: "Nicorette 2mg Nicotine Gums- 105's",
        category: "Wellness & Lifestyle",
        price: 5000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/NIC_EMEA_UK_3574660413052_90691301_GUM_CLASSIC_2MG_105ct_000_TIF.webp",
        description: "Nicorette 2mg Nicotine Gum is a nicotine replacement therapy (NRT) designed to assist individuals in quitting smoking by helping to manage cravings and withdrawal symptoms. This particular strength is typically suggested for those who wait more than 30 minutes after waking before smoking their first cigarette.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    
     {
        id: 2407,
        name: "Nicorette Icy White 2mg Nicotine Gums- 105's",
        category: "Wellness & Lifestyle",
        price: 5000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/NIC_EMEA_UK_3574660446777_90686401_457610_GUM_ICY_2MG_105ct_000_TIF.webp",
        description: "Nicorette Icy White 2mg Nicotine Gum is a nicotine replacement therapy (NRT) designed to assist individuals in quitting smoking by helping to manage cravings and withdrawal symptoms. This particular strength is typically suggested for those who wait more than 30 minutes after waking before smoking their first cigarette.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2408,
        name: "Nicorette Fruitfusion 2mg Nicotine Gums- 210's",
        category: "Wellness & Lifestyle",
        price: 8000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/NIC_EMEA_UK_3574661571669_906848_GUM_FRTFUSION_2MG_210CT_000_TIF.webp",
        description: "Nicorette Fruitfusion 2mg Nicotine Gum is a nicotine replacement therapy (NRT) designed to assist individuals in quitting smoking by helping to manage cravings and withdrawal symptoms. This particular strength is typically suggested for those who wait more than 30 minutes after waking before smoking their first cigarette.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2409,
        name: "Nicorette Invisipatch 25mg Nicotine Patch-7's",
        category: "Wellness & Lifestyle",
        price: 4500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/NIC_EMEA_UK_5010123730314_5929810_495105_INV_PTCH_25MG_7ct_000_TIF.webp",
        description: "Nicorette Invisipatch 25mg Nicotine Patch (7-pack) is a nicotine replacement therapy product designed to help heavy smokers quit by reducing withdrawal symptoms and cravings. The discreet, transparent patches are intended to be used daily for 16 hours and are the highest dose (Step 1) in the Nicorette Invisipatch program",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2410,
        name: "Nicorette Invisipatch 15mg Nicotine Patch-7's",
        category: "Wellness & Lifestyle",
        price: 4500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/NIC_EMEA_UK_5010123730338_5929610_485512_INV_PTCH_15MG_7ct_000_TIF.webp",
        description: "Nicorette Invisipatch 15mg Nicotine Patch (7-pack) is a nicotine replacement therapy product designed to help heavy smokers quit by reducing withdrawal symptoms and cravings. The discreet, transparent patches are intended to be used daily for 16 hours and are the highest dose (Step 1) in the Nicorette Invisipatch program",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2411,
        name: "Nicorette Freshmint 2mg Nicotine Gums- 105's",
        category: "Wellness & Lifestyle",
        price: 4560,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Specialised welness medication/Nicorette/NIC_EU_UK_5010123717841_90720901_458607_GUM_FRSHMNT_2MG_105ct_000_TIF.webp",
        description: "Nicorette Freshmint 2mg Nicotine Gum is a nicotine replacement therapy (NRT) designed to assist individuals in quitting smoking by helping to manage cravings and withdrawal symptoms. This particular strength is typically suggested for those who wait more than 30 minutes after waking before smoking their first cigarette.  ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nicorette',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2500,
        name: "Eno Fruit Salt Sachet Lemon Flavour",
        category: "antacids & digestion",
        price: 6,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Acidity and Heartburns/Eno All/eno-sachet-lemon_1.png",
        description: "Eno Fruit Salt Lemon Flavour is a fast-acting antacid that provides relief from indigestion, heartburn, and flatulence. To use it, mix one sachet with a glass (\(150\) ml) of water and drink the mixture. It is important to follow the dosage instructions, typically not more than two doses in \(24\) hours, and not to use for more than 14 days without consulting a doctor. ",
        rating:4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'GSK',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2501,
        name: "Eno Fruit Salt Sachet Orange Flavour",
        category: "antacids & digestion",
        price: 6,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Acidity and Heartburns/Eno All/eno-sachet-orange.png",
        description: "Eno Fruit Salt Lemon Flavour is a fast-acting antacid that provides relief from indigestion, heartburn, and flatulence. To use it, mix one sachet with a glass (\(150\) ml) of water and drink the mixture. It is important to follow the dosage instructions, typically not more than two doses in \(24\) hours, and not to use for more than 14 days without consulting a doctor. ",
        rating:4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Haleon',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2502,
        name: "Eno Fruit Salt 6 Sachet Lemon Flavour",
        category: "antacids & digestion",
        price: 180,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Acidity and Heartburns/Eno All/eno_sixer_pack_lemon.png",
        description: "Eno Fruit Salt Lemon Flavour is a fast-acting antacid that provides relief from indigestion, heartburn, and flatulence. To use it, mix one sachet with a glass (\(150\) ml) of water and drink the mixture. It is important to follow the dosage instructions, typically not more than two doses in \(24\) hours, and not to use for more than 14 days without consulting a doctor. ",
        rating:4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Haleon',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },
    {
        id: 2502,
        name: "Eno Fruit Salt Regular",
        category: "antacids & digestion",
        price: 30,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Acidity and Heartburns/Eno All/eno-sachet-regular_1.png",
        description: "Eno Fruit Salt regular Flavour is a fast-acting antacid that provides relief from indigestion, heartburn, and flatulence. To use it, mix one sachet with a glass (\(150\) ml) of water and drink the mixture. It is important to follow the dosage instructions, typically not more than two doses in \(24\) hours, and not to use for more than 14 days without consulting a doctor. ",
        rating:4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Haleon',
        badge: '',
        features: [
      'Helps reduce cigarette cravings effectively',
      'Provides controlled nicotine release throughout the day',
      'Supports a smoke-free lifestyle',
      'Clinically proven to aid smoking cessation',
      'Convenient and discreet for everyday use',],
    },


    {
        id: 2600,
        name: "Cetaphil Daily Facial Cleanser-473ml",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/(052385)%20DFC%2016oz%20-%20Front%20(1).png",
        description: "The Cetaphil Daily Facial Cleanser in 473ml is a foaming, gel-based cleanser formulated to deep-clean sensitive, combination, or oily skin without leaving it feeling dry or tight. It's clinically tested and recommended by dermatologists for its gentle yet effective properties.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
   {
        id: 2601,
        name: "Cetaphil Moisturizing Lotion-473ml",
        category: "skincare",
        price: 3100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/(052399) ML 16oz Bottle - Front (1).png",
        description: "The Cetaphil Moisturizing Lotion is a lightweight, fast-absorbing moisturizer suitable for both the face and body. It is formulated for normal to dry and sensitive skin types",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2602,
        name: "Cetaphil Hydrating Foaming Cream Cleanser-473ml",
        category: "skincare",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/(052739) HFCC 16oz - Front (1).png",
        description: "The Cetaphil Hydrating Foaming Cream Cleanser is a cream-to-foam face wash designed for normal, dry, and sensitive skin. Its formula effectively removes dirt, oil, and makeup without disrupting the skin's natural moisture barrier.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2604,
        name: "Cetaphil Acne Fast Rescue Pimple Patch-24's",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/01_B1248-020409-54_PDP_Image1.png",
        description: "The Cetaphil Acne Fast Rescue Pimple Patch is a spot treatment designed for sensitive, acne-prone skin. It is an ultra-thin, invisible patch formulated with salicylic acid to target emerging pimples and deliver visible results in as little as six hours by reducing redness and shrinking the blemish",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
   {
        id: 2605,
        name: "Cetaphil Exfoliating Rough & Bumpy Cream-225g",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/041034-ExfolR&BCream_8ozTube_Front.PNG.png",
        description: "Cetaphil Exfoliating Rough & Bumpy Cream is a dermatologist-developed formula designed to smooth, soothe, and reduce the appearance of rough and bumpy skin. Formulated for sensitive skin, it works to exfoliate, hydrate, and improve skin texture, particularly in conditions like keratosis pilaris (KP)",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2606,
        name: "Cetaphil Daily Facial Moisturiser-118ml",
        category: "skincare",
        price: 4490,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/050376_DFM SPF15_4oz_Bottle-Front.png",
        description: "The Cetaphil Daily Facial Moisturizer with SPF 15 is a lightweight, non-greasy lotion that hydrates and nourishes skin while providing broad-spectrum sun protection. It is designed for sensitive, dry, and normal skin types and is formulated to be non-irritating, hypoallergenic, and non-comedogenic so it won't clog pores.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2607,
        name: "Cetaphil Facial Gentle Foaming Cleanser 237ml",
        category: "skincare",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/051872-GFC8oz_Front.png",
        description: "The Cetaphil Gentle Foaming Cleanser is a self-foaming wash designed for all skin types, including sensitive skin. It is formulated to remove dirt, oil, and makeup without over-drying the skin or leaving it feeling tight. Note that while the product is often sold in a 237ml size, some regional retailers may list it as 236ml.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new look',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2608,
        name: "Cetaphil Firming & Restoring Lotion-473ml",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/052166_FRL_16oz-Front.png",
        description: "This antioxidant formula is specially designed to restore skin's natural glow and smooths skin's appearance for even tone and texture. Potent formula with niacinamide (vitamin B3) improves elasticity to help skin look healthier and more youthful.Replenishes skin overnight to restore skin by morning, and ideal for delicate areas like the neck and chest. Dermatologist tested and clinically proven to be gentle on sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2609,
        name: "Cetaphil Soothing Gel Cream-",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/052223_SGC_16oz-Front.png",
        description: "The Cetaphil Soothing Gel-Cream with Aloe is a lightweight, fast-absorbing moisturizer designed for dry, stressed, cracked, or chapped sensitive skin. Its formula combines aloe vera, allantoin, and vitamin E to provide instant hydration and long-lasting protection against environmental stressors like sun, wind, and cold.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
   {
        id: 2610,
        name: "Cetaphil Advanced Radiance Shea Butter Lotion-473ml ",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/052380 ARL 16oz Bottle - Front (1).png",
        description: "The Cetaphil Advanced Radiance Lotion with Shea Butter is a fragrance-free, non-comedogenic lotion for dry, sensitive skin that promises to hydrate for 48 hours and improve skin texture and luminosity",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2611,
        name: "Cetaphil Moisturizing Cream-453g",
        category: "skincare",
        price: 3400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/052410_MC_16oz-Front.png",
        description: "The Cetaphil Moisturizing Cream (453g) is a dermatologist-recommended, non-greasy cream formulated to provide intense, long-lasting hydration for dry, very dry, and sensitive skin. It is suitable for both face and body and is clinically proven to defend against five signs of skin sensitivity, including dryness, irritation, roughness, tightness, and a weakened skin barrier",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2612,
        name: "Cetaphil Advanced Radiance Cream With Shea Butter-170g",
        category: "skincare",
        price: 4600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/052455_ARC_6oz-Front.png",
        description: "Cetaphil Advanced Radiance Cream with Shea Butter is a rich, hydrating face and body cream designed for dry, dull, and sensitive skin. Formulated with a high concentration of shea butter, it provides 48-hour hydration to replenish and restore skin luminosity. The hypoallergenic and non-comedogenic formula is free of parabens and fragrances, making it suitable for even the most sensitive skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2613,
        name: "Cetaphil Deep Hydration Healthy Glow Daily Face Cream-",
        category: "skincare",
        price: 3100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/052776_DH_HGDC_1-7oz_Jar-Front (2).png",
        description: "This lightweight, non-greasy cream deeply replenishes skin's hydration for 48 hours and improves the overall quality of skin. Formulated with Hyaluronic Acid to immediately soothe and deeply replenish dry, dehydrated sensitive skin.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2614,
        name: "Cetaphil Daily Facial NIGHT Moisturiser",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/053061 DFM Night 3oz Pump-Front.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2614,
        name: "Cetaphil Gentle Make Up Remover-127ml",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/081330_GOFMR_6oz-Front.png",
        description: "The Cetaphil Gentle Oil-Free Makeup Remover is a bi-phase liquid that is designed to remove long-wear and waterproof makeup from the face and eyes. According to Cetaphil, it is designed for sensitive skin, and dermatologist- and ophthalmologist-tested.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2615,
        name: "Cetaphil Gentle Make Up Removing Face Wipes",
        category: "skincare",
        price: 2950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/081331_MURW_25ct-Front.png",
        description: "Cetaphil Gentle Make Up Removing Wipes are a fragrance-free, non-comedogenic facial wipe designed for sensitive skin to remove makeup, dirt, and oil without leaving a residue. They contain soothing ingredients like aloe vera, chamomile, and green tea, are dermatologist- and ophthalmologist-tested, and are ideal for removing both everyday and long-wear or waterproof makeup",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2616,
        name: "Cetaphil Daily Use Face & Body Gentle Cleansing Bar-127g",
        category: "skincare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/081829_GCBar_4-5oz_3pk - right.png",
        description: "The Cetaphil Gentle Cleansing Bar is a non-soap cleanser designed for dry, sensitive skin on the face and body. Formulated with five nourishing ingredients, it cleanses without stripping the skin's natural moisture barrier and leaves the skin feeling soft and hydrated.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2617,
        name: "Cetaphil Gentle Clear Clarifying Acne Cream Cleanser-",
        category: "acne",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/083421_GC_CACC_4-2oz-Front.png",
        description: "This gentle cream-to-lather formula deep cleans to clear and soothe breakouts in acne-prone, sensitive skin without drying. Balanced formula is specially formulated with acne-fighting Salicylic Acid plus soothing aloe and white tea extract to nourish skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2618,
        name: "Cetaphil Gentle Clear Clarifying Acne Cream Cleanser-",
        category: "acne",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/083421_GC_CACC_4-2oz-Front.png",
        description: "This gentle cream-to-lather formula deep cleans to clear and soothe breakouts in acne-prone, sensitive skin without drying. Balanced formula is specially formulated with acne-fighting Salicylic Acid plus soothing aloe and white tea extract to nourish skin",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2619,
        name: "Cetaphil Gentle Clear Mattifying Acne Moisturizer-127ml",
        category: "acne",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/083422_GC_MAM_3oz_Tube-Front.png",
        description: "The Cetaphil Gentle Clear Mattifying Acne Moisturizer is a lightweight, non-comedogenic face lotion designed for sensitive, acne-prone, and oily skin. It contains 0.5% salicylic acid to help clear and prevent breakouts, while also soothing acne-related redness and providing a matte finish",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2620,
        name: "Cetaphil Acne Relief Body Wash-591ml",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/083842 Cetaphil Acne Relief Body Wash - Front (2).png",
        description: "The Cetaphil Acne Relief Body Wash is a gentle, dermatologist-recommended acne cleanser formulated with 2% salicylic acid to treat and prevent breakouts on sensitive, acne-prone skin. It is noted for its non-irritating, non-drying formula that provides 24-hour hydration.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2621,
        name: "Cetaphil Cooling Relief Body Wash-591ml",
        category: "skincare",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/083849 Cetaphil Cooling Relief Body Wash - Front.png",
        description: "The Cetaphil Cooling Relief Body Wash is a gentle, fragrance-free cleanser formulated with eucalyptus to provide a cooling and soothing sensation. The creamy, rich-lather formula is dermatologist-tested and designed for sensitive skin, offering 24-hour relief from dryness. It comes in a 591ml (20 fl oz) bottle with a pump dispenser. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2622,
        name: "Cetaphil Restoraderm Eczema Itch Relief Gel-59ml ",
        category: "eczema",
        price: 4200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/084009-EczemaItchReliefGel2ozTube (1).png",
        description: "The Cetaphil Eczema Restoraderm Itch Relief Gel is a lightweight, steroid-free gel designed to provide instant and long-lasting relief from eczema flare-up symptoms like dryness and itching. It is formulated with soothing colloidal oatmeal and features a cooling, touch-free applicator.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    
    {
        id: 2623,
        name: "Cetaphil Restoraderm Eczema Soothing Moisturizer-473ml ",
        category: "eczema",
        price: 3200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/Eczema-16oz.png",
        description: "The Cetaphil Eczema Restoraderm Soothing Moisturizer is a daily-use lotion designed for eczema-prone skin to soothe itchiness and irritation. It has received the Seal of Acceptance from the National Eczema Association, meaning it is formulated without certain ingredients known to aggravate sensitive skin. The formula is free of steroids, fragrances, and parabens and is clinically tested to be gentle on sensitive skin.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2624,
        name: "Cetaphil Eczema Restoraderm Flare-Up Relief Cream",
        category: "eczema",
        price: 2400,
        originalPrice: null,
        image: "Pewa Dawa/project/Photos/Pewa Dawa Images/Skincare/Cetaphil/eczema-rapid-relief.png",
        description: "The Cetaphil Eczema Restoraderm Flare-Up Relief Cream is a rich, steroid-free cream formulated with 2% colloidal oatmeal to provide rapid relief for eczema flare-up symptoms. It is clinically proven to begin repairing the skin's moisture barrier in 24 hours and hydrate for 48 hours. The formula is also free of parabens and fragrances, and it has been accepted by the National Eczema Association.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2625,
        name: "Cetaphil Ceramides Serum With Cica & Allantion-30ml",
        category: "skincare",
        price: 2099,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cetaphil/Ceramides_Serum_1.png",
        description: "The Cetaphil Ceramide Serum with Cica and Allantoin is a lightweight, non-greasy serum designed to hydrate and restore the skin's moisture barrier. Formulated for sensitive skin, it is clinically proven to lock in moisture for 48 hours and repair the skin's barrier in as little as one week.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Cetaphil',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2700,
        name: "Nivea Perfect & Matte Effect Oil Control Face Wash-",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/1d2a8fd2444e4c8686e99d4bbb749391-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2701,
        name: "Nivea Men Deep Clean 3 in 1 Shower Gel-250ml",
        category: "shower-gels",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/70a977e6842d4bdbb884f1ce1f1fea1f-print.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2702,
        name: "Nivea Sensitive Soothing + Bamboo Extract 3 in 1 Shower Gel-250ml",
        category: "shower-gels",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/86383cb25d9f4ff19cb5c0f41666af67-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2703,
        name: "Nivea Skin Refining Scrub- Normal Skin",
        category: "skincare",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/149948-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2704,
        name: "Nivea Care Shower Care & Diamond- 500ml",
        category: "shower-gels",
        price: 2400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/151510-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2705,
        name: "Nivea Hydro Care SPF 15 Caring Lip Balm-",
        category: "Lipcare",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/156995-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2706,
        name: "Nivea Straberry Shine With Natural Oils",
        category: "Lipcare",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/285316-screen.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2707,
        name: "Nivea Lip Balm 24h+ Moisture Improved Formula",
        category: "Lipcare",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/b8266191bfe04442bf33b099eecc8240-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2707,
        name: "Nivea Lip Balm 24h+ Melt-in Moisture-Blackberry Shine ",
        category: "Lipcare",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/389265-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2708,
        name: "Nivea Lip Balm 24h+ Melt-in Moisture Watermelon Shine ",
        category: "Lipcare",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/389263-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    {
        id: 2709,
        name: "Nivea Lip Balm 24h+ Melt-in Moisture Men Active SPF 15",
        category: "Lipcare",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/389260-web_1010x1180_transparent_png.webp",
        description: ".",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Nivea',
        badge: 'new',
        features: [
      'Provides reliable all-day protection',
      'Soft and gentle on sensitive skin',
      'Breathable material for comfort',
      'Dermatologically tested for safety',],
    },
    
    {
        id: 518,
        name: "Centrum Men 30'S",
        category: "supplements",
        price: 2100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Centrum Supplements/010214_A_1.png",
        description: "The Centrum Men multivitamin in a 30-tablet pack is a daily nutritional supplement formulated with key vitamins and minerals to support men's health. It is designed to assist with energy metabolism, immune function, muscle function, and overall well-being.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '200',
        brand: 'Centrum',
        badge: 'new',
        features: [ 
          '⚡ Supports daily energy release',
          '🛡️ Boosts immune system function',
          '❤️ Promotes muscle and heart health',
          '🧠 Enhances mental performance'],
    },
    {
        id: 519,
        name: "Centrum Men 30'S",
        category: "supplements",
        price: 2100,
        originalPrice: null,
        image: "",
        description: "The Centrum Men multivitamin in a 30-tablet pack is a daily nutritional supplement formulated with key vitamins and minerals to support men's health. It is designed to assist with energy metabolism, immune function, muscle function, and overall well-being.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '200',
        brand: 'Centrum',
        badge: 'new',
        features: [ 
          '⚡ Supports daily energy release',
          '🛡️ Boosts immune system function',
          '❤️ Promotes muscle and heart health',
          '🧠 Enhances mental performance'],
    },
    {
        id: 2700,
        name: "Skyn Cocktail Club Condoms 10's",
        category: "contraceptives",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Cocktailclub10.1_732x1030.jpg",
        description: "The SKYN Cocktail Club 10's is a pack of premium flavored, non-latex condoms from the brand SKYN. The pack of ten includes three different flavors inspired by cocktails: Piña Colada, Cherry Sunrise, and Passion Daiquiri. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
     {
        id: 2701,
        name: "Skyn Elite Large Extra Fit & Superior Sensitivity Condoms 36's",
        category: "contraceptives",
        price: 12000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Elite_large_36_Main_slide_e34101ea-99a8-4935-80c9-78c5872239c4_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 36-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new sensitivity',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2702,
        name: "Skyn Excitation Condoms 12's",
        category: "contraceptives",
        price: 3859,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Excitation12.1_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 36-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new sensitivity',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2703,
        name: "Skyn King Elite Large Condoms 10's",
        category: "contraceptives",
        price: 3850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/king10-1_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new sensitivity',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2704,
        name: "Skyn King Elite Large Extra Glide Condoms 10's",
        category: "contraceptives",
        price: 3850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/king10-1_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2705,
        name: "Skyn King Elite Large Extra Glide Condoms 10's",
        category: "contraceptives",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/king12-1_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },

    {
        id: 2706,
        name: "Skyn Snug Fit Condoms 12's",
        category: "contraceptives",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Mainslide_8b466ab0-639c-4aa8-bc90-74c2da7645c6_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2707,
        name: "Skyn Extra Studed Condoms 22's",
        category: "contraceptives",
        price: 5089,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Mainslide_92253fde-f0e5-4845-866f-6c0be5ad5eb6_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2708,
        name: "Skyn Original Condoms 24's",
        category: "contraceptives",
        price: 5089,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Original24.1_e3b3a197-8f41-43e1-9b28-093ff86123d5_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
    {
        id: 2709,
        name: "Skyn Selection Condoms 36's",
        category: "contraceptives",
        price: 12000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/Selection_36.1_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },
        {
        id: 2710,
        name: "Skyn Supreme Feel  Condoms 30's",
        category: "contraceptives",
        price: 10000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Contraceptives/Skyn/sp-30_732x1030.jpg",
        description: "The SKYN Elite Large Extra Fit & Superior Sensitivity Condoms in a 10-count box are non-latex condoms that are both longer and wider than the standard SKYN condoms. They are made with SKYNFEEL™, a soft polyisoprene material that is suitable for individuals with latex allergies ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'SKYN',
        badge: 'new feel',
        features: [
      'Provides reliable protection',
      'Ultra-thin for natural feel',
      'Smooth, lubricated texture',
      'Dermatologically tested and gentle',
      'Free from fragrances and harsh chemicals'],
    },



    {
        id: 1700,
        name: "Glucomet N Glibenclamide Metformin Hydrochloride 28's",
        category: "diabetes",
        price: 385,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glucomet 2 N.png",
        description: "Glucomet Glibenclamide is a sulfonylurea antidiabetic. Sulfonylureas appear to have several modes of action, apparently mediated by inhibition of ATP-sensitive potassium channels.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1701,
        name: "Glucomet Metformin Hydrochloride 56's",
        category: "diabetes",
        price: 1,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glucomet 2 Regular.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1702,
        name: "Glucomet XR Metformin Hydrochloride Extended Release 28's",
        category: "diabetes",
        price: 1,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glucomet XR.png",
        description: "500mg, 750mg, 1000mg Metformin Hydrochloride is a biguanide antidiabetic. Glucomet® is given orally for the treatment of type 2 diabetes mellitus.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1703,
        name: "Glucowell Met Vildagliptin and Metformin Hydrochloride 50/500 28's",
        category: "diabetes",
        price: 2060,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glucowell Met.png",
        description: "Glucowell-Met combines two antihyperglycaemic agents with complimentary mechanisms of action to improve glycemic control in patients with type 2 diabetes: Vildagliptin, a member of the islet enhancer class, and Metformin hydrochloride, a member of the Biguanide class. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },
    {
        id: 1704,
        name: "Glucowell Met Vildagliptin and Metformin Hydrochloride 50/1000 28's",
        category: "diabetes",
        price: 2460,
        originalPrice: null,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5FwN5mbNZi89FLDJZzDmpmAeDGndg9Labyg&s",
        description: "Glucowell-Met combines two antihyperglycaemic agents with complimentary mechanisms of action to improve glycemic control in patients with type 2 diabetes: Vildagliptin, a member of the islet enhancer class, and Metformin hydrochloride, a member of the Biguanide class. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },
    {
        id: 1705,
        name: "Glucowell Met Vildagliptin and Metformin Hydrochloride 50/850 28's",
        category: "diabetes",
        price: 2460,
        originalPrice: null,
        image: "https://doveypharma.com/public/images/20240717090631_original__media_92.jpg",
        description: "Glucowell-Met combines two antihyperglycaemic agents with complimentary mechanisms of action to improve glycemic control in patients with type 2 diabetes: Vildagliptin, a member of the islet enhancer class, and Metformin hydrochloride, a member of the Biguanide class. ",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },
    {
        id: 1706,
        name: "Glucowell Vildagliptin 50mg 28's ",
        category: "diabetes",
        price: 1780,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glucowell Regular.png",
        description: "Glucowell 50mg is a brand of vildagliptin, a prescription medication used to treat type 2 diabetes. Vildagliptin helps control blood sugar levels, especially when diet and exercise alone are not sufficient.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },
    {
        id: 1707,
        name: "Glypin Glimepiride 4mg 28's ",
        category: "diabetes",
        price: 690,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glypin.png",
        description: "Glypin 4mg is a brand name for the medication glimepiride, an oral tablet used to manage type 2 diabetes. It belongs to a class of drugs called sulfonylureas, which help lower blood sugar by stimulating the pancreas to release more insulin. It is typically used in conjunction with a proper diet and regular exercise",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },
    {
        id: 1708,
        name: "Glysit Dapagliflozin 10mg 28's",
        category: "diabetes",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glysit.png",
        description: "Glysit (Dapagliflozin) 10mg is a prescription medication primarily used to manage blood sugar levels in adults with type 2 diabetes. It is also used to reduce the risk of hospitalization for heart failure and to lower the risk of worsening kidney disease",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },
    {
        id: 1800,
        name: "Glysit Dapagliflozin 10mg 28's",
        category: "diabetes",
        price: 1,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Diabetes/Glysit.png",
        description: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'COSMOS',
        badge: 'PRESCRIPTION',
        features: [
      'Helps regulate blood sugar levels',
      'Supports healthy insulin function',
      'Enriched with essential vitamins and minerals',
      'Promotes overall energy and wellness',
      'No added sugars or artificial preservatives'],
    },

    {
        id: 1600,
        name: "Nivea Aloe Vera Fresh Shower 250ml",
        category: "skincare",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/2ed0209bc3d443408a8cf92feccebfa6-web_1010x1180_transparent_png.webp",
        description: "Premium hair growth formula with natural ingredients for stronger, healthier hair.",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'sale',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1601,
        name: "Nivea Refreshing Day Cream",
        category: "skincare",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/4f3c5bfa7d4d4680b3c4f20b62ddb25f-online_1180_png.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'sale',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1602,
        name: "Nivea Sun For Kids 200ml",
        category: "skincare",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/5b02c85ba8234364826400e8d0e46b16-web_1010x1180_transparent_png.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    
     {
        id: 1603,
        name: "Nivea Fresh Sensation Anti-Perspirant 150ml ",
        category: "skincare",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/5b548d7d89da47fe9a1923714c893889-web_1010x1180_transparent_png.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1604,
        name: "Nivea Pearl & Beauty Anti-Perspirant 150ml ",
        category: "skincare",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/6ce644788da14dfba8c0f91f9fbc8f58-web_1010x1180_transparent_png.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: false,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1605,
        name: "Nivea Men Deep Darkwood 150ml",
        category: "men personal care",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/7db792572bea49d1958d39606734c789-print.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: false,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1606,
        name: "Nivea Black & White Invisible 50ml",
        category: "men personal care",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/9f8e4e3104084f38b34166980d0b7aec-screen.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1607,
        name: "Nivea Men Deep Black Carbon Espresso Roll-on 50ml",
        category: "men personal care",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/44f79a58846d49a799f0a54a9ee87ada-screen.jpg",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
     {
        id: 1608,
        name: "Nivea Men Sensitive After Shave Balm",
        category: "men personal care ",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/228266-web_1010x1180_transparent_png.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
    {
        id: 1602,
        name: "Nivea Sun For Kids 200ml",
        category: "skincare",
        price: 2480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/5b02c85ba8234364826400e8d0e46b16-web_1010x1180_transparent_png.webp",
        description: ".",
        badge: "",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Pewa Dawa',
        badge: 'new',
        features: [
      'Contains 25 essential vitamins and minerals',
      'rejuvinates skin faster',
      'Promotes healthy hair',
      'Third-party tested for purity',
      'No artificial preservatives'],
    },
   {
        id: 8200,
        name: "Huggies Extra Care Newborn 4 in 1",
        category: "babycare",
        price: 850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/19452_main.jpg",
        description: "Huggies Extra Care Newborn diapers come in a 21-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'new feel',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8201,
        name: "Huggies Dry Comfort Diapers Size 3 9's",
        category: "babycare",
        price: 850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/19455_main.jpg",
        description: "Huggies Extra Care Newborn diapers come in a 21-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8201,
        name: "Huggies Dry Comfort Diapers Size 3 9's",
        category: "babycare",
        price: 270,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/19455_main.jpg",
        description: "Huggies Dry Comfort Diapers Size 3 come in a 9-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8202,
        name: "Huggies Dry Comfort Diapers Size 3 46's",
        category: "babycare",
        price: 2050,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/19463_main.jpg",
        description: "Huggies Dry Comfort Diapers Size 3 come in a 46-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8203,
        name: "Huggies Dry Comfort Diapers Size 4 44's",
        category: "babycare",
        price: 1699,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/19464_main.jpg",
        description: "Huggies Dry Comfort Diapers Size 4 come in a 46-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8204,
        name: "Huggies Dry Comfort Diapers Size 5 44's",
        category: "babycare",
        price: 1699,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/19465_main.jpg",
        description: "Huggies Dry Comfort Diapers Size 5 come in a 46-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8205,
        name: "Huggies Dry Comfort Diapers Size 2 52's",
        category: "babycare",
        price: 1699,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/46376_main.jpg",
        description: "Huggies Dry Comfort Diapers Size 2 come in a 52-piece pack for babies up to 5 kg. They are dermatologist-approved, featuring a wetness indicator that changes color, a special waistband pocket to prevent leaks, and soft, breathable materials to keep the baby dry and comfortable. These diapers are designed to provide superior skin care for newborns, are free from perfume, latex, and chlorine bleach, and offer up to 12 hours of dryness. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8206,
        name: "Huggies Gold Pants Size 3 6-11kgs 26's",
        category: "babycare",
        price: 1499,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/104581_main.jpg",
        description: "Huggies Gold Pants Size 3 (6-11kg) are disposable pull-up diapers with an underwear-like fit, featuring a soft, stretchy waistband and active absorption channels to keep babies dry for up to 12 hours. They are designed for moving babies and have tear-away sides for easy removal, with soft, breathable materials for comfort. This 26-pack contains cute Disney Mickey & Minnie designs and provides reliable protection with double leak guards. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8207,
        name: "Huggies Extra Care Pants Size 4 8-14kgs 40's",
        category: "babycare",
        price: 2099,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/160238_main.jpg",
        description: "Huggies Extra Care Pants Size 4 8-14kgs 40's are disposable pull-up diapers with an underwear-like fit, featuring a soft, stretchy waistband and active absorption channels to keep babies dry for up to 12 hours. They are designed for moving babies and have tear-away sides for easy removal, with soft, breathable materials for comfort. This 26-pack contains cute Disney Mickey & Minnie designs and provides reliable protection with double leak guards. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8208,
        name: "Huggies Extra Care Pants Size 5 8-14kgs 40's",
        category: "babycare",
        price: 2099,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/160239_main.jpg",
        description: "Huggies Extra Care Pants Size 4 8-14kgs 40's are disposable pull-up diapers with an underwear-like fit, featuring a soft, stretchy waistband and active absorption channels to keep babies dry for up to 12 hours. They are designed for moving babies and have tear-away sides for easy removal, with soft, breathable materials for comfort. This 26-pack contains cute Disney Mickey & Minnie designs and provides reliable protection with double leak guards. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8209,
        name: "Huggies Dry Comfort Diaper Pants Size 3 6-11kgs 31's",
        category: "babycare",
        price: 1150,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/192408_main.jpg",
        description: "Huggies Dry Comfort Pants Size 3 6-11kgs 31's are disposable pull-up diapers with an underwear-like fit, featuring a soft, stretchy waistband and active absorption channels to keep babies dry for up to 12 hours. They are designed for moving babies and have tear-away sides for easy removal, with soft, breathable materials for comfort. This 26-pack contains cute Disney Mickey & Minnie designs and provides reliable protection with double leak guards. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'new Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8210,
        name: "Huggies Dry Comfort Pants Size 6 15kgs+ 48's",
        category: "babycare",
        price: 2095,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Huggies/192415_main.jpg",
        description: "Huggies Dry Comfort Pants Size 6 6-11kgs 48's are disposable pull-up diapers with an underwear-like fit, featuring a soft, stretchy waistband and active absorption channels to keep babies dry for up to 12 hours. They are designed for moving babies and have tear-away sides for easy removal, with soft, breathable materials for comfort. This 26-pack contains cute Disney Mickey & Minnie designs and provides reliable protection with double leak guards. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Huggies',
        badge: 'Comfy',
        features: [
      'Absorbency: Equipped with an absorbent layer that locks away wetness to keep the baby dry.',
      'Leakage protection: Features a special waistband pocket to prevent leaks',
      'Wetness indicator: Changes color when wet, signaling that a diaper change is needed',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8211,
        name: "Johnson's Baby Bedtime Bath 400ml",
        category: "babycare",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/bedtime_bath_400ml_381371174744.webp",
        description: "Johnson's Baby Bedtime Bath 400ml is a tear-free, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8212,
        name: "Johnson's Baby Bedtime Moisture wash 400ml",
        category: "babycare",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/bedtime_moisture_wash_381371174805_.webp",
        description: "Johnson's Baby Bedtime Moisture wash is a tear-free, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
        {
        id: 8213,
        name: "Johnson's Bedtime Baby Bubble Bath 400ml",
        category: "babycare",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/bedtime-baby-bubble-bath1.webp",
        description: "Johnson's Bedtime Baby Bubble Bath 400ml a tear-free, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8214,
        name: "Johnson's Baby Care Essential Gift Set",
        category: "babycare",
        price: 2135,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/JBY_NA_US_381371197569_381371197_231105_BABY_CARE_ESSENTIALS_GIFT_SET_00345.webp",
        description: "This gentle baby care set includes three travel-sized cleansing and skincare products designed for a baby’s delicate skin. It features a 3.4 fl. oz. bottle of Johnson’s Head-to-Toe 2-in-1 Baby Body Wash & Shampoo that gently cleanses while preserving natural moisture, a 3.4 fl. oz. bottle of Johnson’s Baby Lotion enriched with coconut oil to nourish and hydrate skin for up to 24 hours, and a 1 oz. tube of Desitin Maximum Strength Diaper Rash Paste containing 40% zinc oxide for up to 12 hours of rash protection. This convenient, travel-friendly gift set from Johnson’s and Desitin is ideal for new or expecting parents.. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'sale',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8215,
        name: "Johnson's Bedtime Baby Bubble Bath 400ml",
        category: "babycare",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/bedtime-baby-bubble-bath1.webp",
        description: "Johnson's Bedtime Baby Bubble Bath 400ml a tear-free, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
        {
        id: 8216,
        name: "Johnson's Baby Gold Shampoo 400ml",
        category: "babycare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/JNB_NA_US_381371177301_111773016_449509_Baby_Gold_Shampoo_13p6oz_00000_copy.webp",
        description: "Johnson's Baby Gold Shampoo 400ml, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8217,
        name: "Johnson's Head to Toe Baby Wash & Shampoo 400ml",
        category: "babycare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/JNB_NA_US_381371196654_111966516_450203_HTT_13p6oz_00000_copy_2.webp",
        description: "Johnson's Baby Gold Shampoo 400ml, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8218,
        name: "Johnson's Baby Oil 591ml",
        category: "babycare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/jns_381370033202_baby_oil_20oz_0000_1000wx1000h.webp",
        description: "Johnson's Baby Gold Shampoo 400ml, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8219,
        name: "Johnson's Baby Bedtime Lotion 800ml",
        category: "babycare",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/jns_381371174621_800ml_00000_1000wx1000h.webp",
        description: "Johnson's Baby Gold Shampoo 400ml, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
    }, 
    {
        id: 8220,
        name: "Johnson'Cottontouch Newborn Face & body Lotion 800ml",
        category: "babycare",
        price: 2300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Baby & Child Care/Johnson's Baby/jns_381371178346_cottontouch_newborn_face_and_body_lotion_800ml_00000_1000wx1000h.webp",
        description: "Johnson's Baby Gold Shampoo 400ml, hypoallergenic liquid wash with calming aromas designed to help relax your baby as part of a clinically proven three-step bedtime routine. ",
        badge: "new feel",
        rating: 4.8,
        reviewCount: 130,
        inStock: true,
        sku: '300',
        brand: 'Johnsons',
        badge: 'new',
        features: [
      'Enhanced with soothing NaturalCalm aromas, a blend of jasmine, lily, and pink rose petals, to help soothe and comfort the baby before sleep.',
      'The product is dermatologist- and pediatrician-tested and is suitable for sensitive skin. Johnsons follows a 5-step safety assurance process for their products',
      'Dermatologist-tested: Approved for gentle care of delicate newborn skin',
      'No artificial preservatives'],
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
        name: "Cartil Omega Capsules 30",
        category: "supplements",
        price: 2350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Cartil Omega Capsules 30_s.jpg",
        description: "Complete daily nutrition with essential vitamins and minerals.",
        badge: "new",
        rating: 4.9,
        features: [
        'Contains 25 essential vitamins and minerals',
        'grows hair faster',
        'Promotes healthy hair',
        'Third-party tested for purity',
        'No artificial preservatives'],
        reviewCount: 128,
        inStock: true,
        images: [
      'Photos/Pewa Dawa Images/Supplements/Mega Osteomin Capsules 30’s.PNG',
      'Photos/Pewa Dawa Images/Supplements/Mega Osteomin Capsules 30’s.PNG',
      'Photos/Pewa Dawa Images/Supplements/Mega Osteomin Capsules 30’s.PNG',
      'Photos/Pewa Dawa Images/Supplements/Mega Osteomin Capsules 30’s.PNG'
    ],
    },
     {
        id: 15,
        name: "Nivea Cocoa Butter Body Cream",
        category: "supplements",
        price: 2510,
        originalPrice: 2800,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/1f22ae9c88aa409f8e2bc221fc52fbe4-web_1010x1180_transparent_png.webp",
        description: "Mega Osteomin Capsules 30’s – calcium and mineral supplement that supports strong bones, healthy teeth, and joint health. Ideal for bone strength and osteoporosis prevention.",
        badge: "new",
        rating: 4.9
    },
    {
        id: 4,
        name: "Mega Osteomin Capsules 30’s",
        category: "supplements",
        price: 2510,
        originalPrice: 2800,
        image: "Photos/Pewa Dawa Images/Supplements/Mega Osteomin Capsules 30’s.PNG",
        description: "Mega Osteomin Capsules 30’s – calcium and mineral supplement that supports strong bones, healthy teeth, and joint health. Ideal for bone strength and osteoporosis prevention.",
        badge: "new",
        rating: 4.9
    },
    
    {
        id: 5,
        name: "Now Omega 3-6-9 Softgels 100_s.",
        category: "supplements",
        price: 2810,
        originalPrice: 3000,
        image: "Photos/Pewa Dawa Images/Supplements/Now Omega 3-6-9 Softgels 100_s.JPG",
        description: "Gentle moisturizing lotion specially formulated for baby's delicate skin.",
        badge: null,
        rating: 4.7
    },
    {
        id: 6,
        name: "Osteocare Liquid 200ml",
        category: "supplements",
        price: 1250,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Osteocare Liquid 200ml jpg.jpg",
        description: "Osteocare Liquid 200ml – calcium, magnesium, zinc, and vitamin D supplement in liquid form for strong bones, teeth, and overall bone health. Ideal for children and adults..",
        badge: "sale",
        rating: 4.8
    },
    {
        id: 7,
        name: "Osteocare Plus Omega 3 & Soy 28-56 Tablets",
        category: "supplements",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Osteocare Plus Omega 3 & Soy 28-56 Tablets.JPG",
        description: "Osteocare Plus Omega-3 & Soy Tablets – advanced bone health formula with calcium, vitamin D, magnesium, omega-3, and soy isoflavones for strong bones, joints, and overall wellness.",
        badge: "bestseller",
        rating: 4.8
    },
    {
        id: 8,
        name: "Osteocare Tablets 30_s",
        category: "supplements",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Osteocare Tablets 30_s.webp",
        description: "Osteocare Plus Omega-3 & Soy Tablets – advanced bone health formula with calcium, vitamin D, magnesium, omega-3, and soy isoflavones for strong bones, joints, and overall wellness.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 9,
        name: "Osteocare Tablets 30_s",
        category: "supplements",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Osteocare Tablets 30_s.webp",
        description: "Osteocare Plus Omega-3 & Soy Tablets – advanced bone health formula with calcium, vitamin D, magnesium, omega-3, and soy isoflavones for strong bones, joints, and overall wellness.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 10,
        name: "Osteocare Tablets 30_s",
        category: "supplements",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Osteocare Tablets 30_s.webp",
        description: "Osteocare Plus Omega-3 & Soy Tablets – advanced bone health formula with calcium, vitamin D, magnesium, omega-3, and soy isoflavones for strong bones, joints, and overall wellness.",
        badge: "offer",
        rating: 4.8
    },
     {
        id: 11,
        name: "Osteocare Tablets 30_s",
        category: "supplements",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Wellman 50+Tablets 30_s.JPG",
        description: "Osteocare Plus Omega-3 & Soy Tablets – advanced bone health formula with calcium, vitamin D, magnesium, omega-3, and soy isoflavones for strong bones, joints, and overall wellness.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 12,
        name: "Wellman 50+Tablets 30",
        category: "supplements",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Wellman 50+Tablets 30_s.JPG",
        description: "Wellman 50+ Tablets 30’s – daily multivitamin for men over 50 with vitamins, minerals, ginseng, and Co-Q10 to support energy, immunity, heart, brain, and overall vitality.",
        badge: "offer",
        rating: 4.8
    },
     {
        id: 13,
        name: "Wellman 70+Tablets 30",
        category: "supplements",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Wellman 70+ Tablets 30_s.JPG",
        description: "Wellman 70+ Tablets 30’s – daily multivitamin for men over 70 with vitamins, minerals, ginseng, and Co-Q10 to support energy, immunity, heart, brain, and overall vitality.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 14,
        name: "Wellman Plus Omega 3-6-9 28Caps+28Tablets",
        category: "supplements",
        price: 3200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Wellman Plus Omega 3-6-9 28Caps+28Tablets.JPG",
        description: "Wellman Plus Omega 3-6-9 – complete men’s health supplement with multivitamins, omega-3, 6 & 9, Co-Q10, and ginseng to support energy, heart, brain, and immune health.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 15,
        name: "Wellman Prostate Tablets 60_s.JPG",
        category: "supplements",
        price: 5200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Wellman Prostate Tablets 60_s.JPG",
        description: "Wellman Prostate Tablets 60’s – advanced supplement for men’s prostate health with vitamins, minerals, amino acids, and plant extracts to support urinary and reproductive health.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 16,
        name: "Always Daily Panty Liners Large 16_s Scented",
        category: "women personal care",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Always Daily Panty Liners Large 16_s Scented.JPG",
        description: "Always Daily Panty Liners Large 16’s Scented – breathable, comfortable panty liners with a fresh scent for all-day cleanliness, protection, and confidence.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 17,
        name: "Always Daily Panty Liners Large 40_s Scented",
        category: "women personal care",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Always EveryDay Normal Economy Panty Liners 40s.JPG",
        description: "Always Daily Panty Liners Large 40’s Scented – breathable, comfortable panty liners with a fresh scent for all-day cleanliness, protection, and confidence.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 18,
        name: "Always Max Thick Extra Long Duos Night 14s",
        category: "women personal care",
        price: 240,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Always Max Thick Extra Long Duos Night 14s.JPG",
        description: "Always Maxi Thick Extra Long Duo Night 14’s – ultra-absorbent sanitary pads with extra length and thickness for maximum overnight protection and comfort.",
        badge: "offer",
        rating: 4.8
    },
    {
        id: 19,
        name: "Always Max Thick Extra Long Duos Night 7s",
        category: "women personal care",
        price: 240,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Always Maxi Thick Extra Long Night 7s.JPG",
        description: "Always Maxi Thick Extra Long Duo Night 7’s – ultra-absorbent sanitary pads with extra length and thickness for maximum overnight protection and comfort.",
        badge: "amazing offer",
        rating: 4.8
    },
    {
        id: 20,
        name: "Always Soft Max Thick Long",
        category: "women personal care",
        price: 89,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Women Personal care/Always Soft Max Thick Long 7_s.JPG",
        description: "Always Soft Max Thick Long ultra-absorbent sanitary pads with extra length and thickness for maximum overnight protection and comfort.",
        badge: "amazing offer",
        rating: 4.8
    },
    {
        id: 21,
        name: "Andolex C Mouthwash 200ml",
        category: "oral-care",
        price: 2775,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Andolex C Mouthwash 200ml.JPG",
        description: "Andolex-C Mouthwash 200ml – fast-acting oral rinse that relieves mouth ulcers, sore throats, gum inflammation, and post-dental procedure discomfort.",
        badge: "smile and shine",
        rating: 4.8
    },
    {
        id: 22,
        name: "Betadine Mouthwash Gargle 1_ 250ml",
        category: "oral-care",
        price: 1400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Betadine Mouthwash Gargle 1_ 250ml jpg.jpg",
        description: "Betadine Mouthwash Gargle 1_ 250ml – fast-acting oral rinse that relieves mouth ulcers, sore throats, gum inflammation, and post-dental procedure discomfort.",
        badge: "smile and shine",
        rating: 4.8
    },
    {
        id: 23,
        name: "Candid Mouth Paint 15ml",
        category: "oral-care",
        price: 225,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Candid Mouth Paint 15ml.webp",
        description: "Candid Mouth Paint 15ml – antifungal oral solution for treating mouth thrush, oral candidiasis, and fungal infections inside the mouth.",
        badge: "smile and shine",
        rating: 4.8
    },
    {
        id: 24,
        name: "Listerine Mouthwash Coolmint 750ml",
        category: "oral-care",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine Mouthwash Coolmint 750ml.JPG",
        description: "Listerine Mouthwash Coolmint 750ml – powerful antibacterial mouthwash that kills 99.9% of germs, fights plaque, prevents bad breath, and leaves a lasting cool mint freshness.",
        badge: "smile and shine",
        rating: 4.8
    },
    {
        id: 25,
        name: "Listerine Mouthwash Total Care 750ml.JPG",
        category: "oral-care",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine Mouthwash Total Care 750ml.JPG",
        description: "Listerine Mouthwash Total Care 750ml.JPG – powerful antibacterial mouthwash that kills 99.9% of germs, fights plaque, prevents bad breath, and leaves a lasting cool mint freshness.",
        badge: "smile and shine",
        rating: 4.8
    },
    {
        id: 26,
        name: "Sonatec Mouthwash Alcohol Free 250ml",
        category: "oral-care",
        price: 410,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Sonatec Mouthwash Alcohol Free 250ml.jpg",
        description: "Sonatec Mouthwash Alcohol Free 250ml – powerful antibacterial mouthwash that kills 99.9% of germs, fights plaque, prevents bad breath, and leaves a lasting cool mint freshness.",
        badge: "smile and shine",
        rating: 4.8
    },
    {
        id: 27,
        name: "La Roche Cicaplast Baume B5 100ml",
        category: "skincare",
        brand: "La roche",
        price: 3680,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche Cicaplast Baume B5 100ml.JPG",
        description: "La Roche Cicaplast Baume B5 – soothing multi-purpose balm that repairs, hydrates, and protects irritated or sensitive skin for the whole family.",
        badge: "Glow up",
        rating: 4.8
    },
    {
        id: 28,
        name: "La Roche Effaclar Duo 40ml",
        category: "skincare",
        brand: "La roche",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche Effaclar Duo 40ml.jpg",
        description: "La Roche Effaclar Duo soothing multi-purpose balm that repairs, hydrates, and protects irritated or sensitive skin for the whole family.",
        badge: "Glow up",
        rating: 4.8
    },
    {
        id: 28,
        name: "La Roche Effaclar Duo 40ml",
        category: "skincare",
        brand: "La roche",
        price: 2700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche Effaclar Duo 40ml.jpg",
        description: "La Roche Effaclar Duo soothing multi-purpose balm that repairs, hydrates, and protects irritated or sensitive skin for the whole family.",
        badge: "Glow up",
        rating: 4.8
    },
    {
        id: 29,
        name: "La Roche Lipikar Baume Ap+M 400ml",
        category: "skincare",
        brand: "La roche",
        price: 4100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche Lipikar Baume Ap+M 400ml - Copy.JPG",
        description: "La Roche-Posay Lipikar Baume AP+M 400ml – nourishing body balm for very dry, sensitive, and eczema-prone skin. Provides 48-hour hydration, relieves itching, and restores the skin barrier..",
        badge: "Glow up",
        rating: 4.8
    },
        {
        id: 30,
        name: "La Roche Lipikar Syndet Ap+ 400ml",
        category: "skincare",
        brand: "La roche",
        price: 3250,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche Lipikar Syndet Ap+ 400ml - Copy.JPG",
        description: "La Roche Lipikar Syndet Ap+ 400ml – nourishing body balm for very dry, sensitive, and eczema-prone skin. Provides 48-hour hydration, relieves itching, and restores the skin barrier..",
        badge: "Glow up",
        rating: 4.8
    },
        {
        id: 400,
        name: "CeraVe Skin Renewing Retinol Serum 30ml ",
        category: "skincare",
        brand: "CeRave",
        price: 3250,
        originalPrice: null,
        image: "Pewa Dawa/project/Photos/Pewa Dawa Images/Skincare/Cerave/71R7zJGeXwL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "La Roche Lipikar Syndet Ap+ 400ml – nourishing body balm for very dry, sensitive, and eczema-prone skin. Provides 48-hour hydration, relieves itching, and restores the skin barrier..",
        badge: "best seller",
        rating: 4.8
    },
     {
        id: 31,
        name: "La Roche Posay Acne Routine Kit",
        category: "skincare",
        brand: "La roche",
        price: 4100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche Posay Acne Routine Kit - Copy.JPG",
        description: "La Roche-Posay Acne Routine Kit – dermatologist-recommended skincare set for oily, acne-prone skin. Helps clear breakouts, unclog pores, and reduce excess oil while protecting the skin barrier.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 33,
        name:  "La Roche-Posay Anthel.Fluid UVMune 400 Spf50",
        category: "skincare",
        brand: "La roche",
        price: 3400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Anthel.Fluid UVMune 400 Spf50.JPG",
        description: "La Roche Posay Fluid Face UVMune 400 SPF50 is ultra-resistant fluid with very high broad-spectrum sunscreen protection for a healthy glow effect, non-greasy, no white marks, and non-eye stinging. Very water resistant, non-sticky with instant absorption. Highest UVA protection. No ashy look.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 34,
        name:  "La Roche-Posay Anthelios Shaka Spray Spf50",
        category: "skincare",
        brand: "La roche",
        price: 4300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Anthelios Shaka Spray Spf50.JPG",
        description: "La Roche-Posay Anthelios Shaka Spray SPF50 – lightweight, high-protection sunscreen spray for face & body. Protects against UVA/UVB, water-resistant, and suitable for sensitive skin.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 34,
        name:  "La Roche-Posay Cicaplast Baume B5 15ml",
        category: "skincare",
        brand: "La roche",
        price: 2360,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Cicaplast Baume B5 15ml.JPG",
        description: "La Roche-Posay Cicaplast Baume B5 15ml – soothing, repairing balm for irritated, dry, or damaged skin. Enriched with Panthenol & Madecassoside to restore and protect.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 35,
        name:  "La Roche-Posay Cicaplast Baume B5 40ml",
        category: "skincare",
        brand: "La roche",
        price: 3360,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Cicaplast Baume B5 40ml.JPG",
        description: "La Roche-Posay Cicaplast Baume B5 40ml – soothing, repairing balm for irritated, dry, or damaged skin. Enriched with Panthenol & Madecassoside to restore and protect.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 36,
        name:  "La Roche-Posay Cicaplast Baume B5 40ml",
        category: "skincare",
        brand: "La roche",
        price: 3360,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Cicaplast Baume B5 40ml.JPG",
        description: "La Roche-Posay Cicaplast Baume B5 40ml – soothing, repairing balm for irritated, dry, or damaged skin. Enriched with Panthenol & Madecassoside to restore and protect.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 37,
        name:  "La Roche-Posay Effaclar Duo(+) Spf30 40ml",
        category: "skincare",
        brand: "La roche",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Effaclar Duo(+) Spf30 40ml.JPG",
        description: "La Roche-Posay Effaclar Duo(+) SPF30 40ml – anti-blemish moisturizer with sun protection. Targets acne, prevents marks, and shields skin against UVA/UVB rays.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 38,
        name:  "La Roche-Posay Effaclar foam Cleanser 50ml",
        category: "skincare",
        brand: "La roche",
        price: 2850,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Effaclar foam Cleanser 50ml.JPG",
        description: "La Roche-Posay Effaclar Foaming Cleanser 50ml – purifying face wash for oily, acne-prone, and sensitive skin. Gently removes excess oil, dirt, and impurities without over-drying..",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 39,
        name:  "La Roche-Posay Lipikar Baume Ap+75ml",
        category: "skincare",
        brand: "La roche",
        price: 3210,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Lipikar Baume Ap+75ml.JPG",
        description: "La Roche-Posay Lipikar Baume AP+ 75ml – soothing balm for dry, sensitive, and eczema-prone skin. Provides 48-hour hydration, relieves itching, and restores the skin barrier.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 40,
        name:  "La Roche-Posay Lipikar Lotion 400ml",
        category: "skincare",
        brand: "La roche",
        price: 3950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Lipikar Lotion 400ml.JPG",
        description: "La Roche-Posay Lipikar Baume AP+ 75ml – soothing balm for dry, sensitive, and eczema-prone skin. Provides 48-hour hydration, relieves itching, and restores the skin barrier.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 50,
        name:  "La Roche-Posay Lipikar Lotion 400ml",
        category: "bites and stings",
        brand: "La roche",
        price: 3950,
        originalPrice: null,
    image: "/images/Anthisan%20Bite%20%26%20Sting%20Cream%2020g.jpg",
        description: "La Roche-Posay Lipikar Baume AP+ 75ml – soothing balm for dry, sensitive, and eczema-prone skin. Provides 48-hour hydration, relieves itching, and restores the skin barrier.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 41,
        name:  "La Roche-Posay Lipikar Surgars Cleansing Bar 150g",
        category: "skincare",
        brand: "La roche",
        price: 950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Lipikar Surgars Cleansing Bar 150g.JPG",
        description: "La Roche-Posay Lipikar Surgras Cleansing Bar 150g – nourishing soap bar for dry, sensitive skin. Gently cleanses, hydrates, and protects the skin barrier.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 42,
        name:  "La Roche-Posay Lipikar Syndet Ap+ 200ml",
        category: "skincare",
        brand: "La roche",
        price: 1950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Lipikar Syndet Ap+ 200ml.JPG",
        description: "La Roche-Posay Lipikar Syndet AP+ 200ml – gentle cream wash for dry, sensitive, and eczema-prone skin. Hydrates, soothes itching, and restores the skin barrier.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 43,
        name:  "La Roche-Posay Pigmentclar Cleanser 125ml",
        category: "skincare",
        brand: "La roche",
        price: 4100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Pigmentclar Cleanser 125ml.JPG",
        description: "La Roche-Posay Pigmentclar Cleanser 125ml – brightening foaming cream that gently exfoliates to even skin tone, remove impurities, and restore skin radiance.",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 44,
        name:  "La Roche-Posay Pigmentclar Eye Cream 15ml",
        category: "skincare",
        brand: "La roche",
        price: 4840,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Pigmentclar Eye Cream 15ml.JPG",
        description: "La Roche-Posay Pigmentclar Eye Cream 15ml – brightening eye cream that targets dark circles, evens skin tone, and restores radiance to tired eyes..",
        badge: "recommended",
        rating: 4.8
    },
    {
        id: 45,
        name:  "La Roche-Posay Pigmentclar Moist Spf30 40ml",
        category: "skincare",
        brand: "La roche",
        price: 5655,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Pigmentclar Moist Spf30 40ml.JPG",
        description: "La Roche-Posay Pigmentclar Moist SPF30 40ml – daily moisturizer that hydrates, corrects dark spots, and protects against UV rays for a brighter, even skin tone.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 46,
        name:  "La Roche-Posay Pigmentclar Moist Spf30 40ml",
        category: "skincare",
        brand: "La roche",
        price: 5655,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/La Roche-Posay Pigmentclar Moist Spf30 40ml.JPG",
        description: "La Roche-Posay Pigmentclar Moist SPF30 40ml – daily moisturizer that hydrates, corrects dark spots, and protects against UV rays for a brighter, even skin tone.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 47,
        name:  "CeraVe Skin Renewing Cream",
        category: "skincare",
        brand: "CeraVe",
        price: 5955,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/CeraVe Skin Renewing Cream.webp",
        description: "CeraVe Skin Renewing Day Cream 50g is a non-comedogenic, anti-aging moisturizer formulated with encapsulated retinol and Broad Spectrum SPF 30 sunscreen. It is designed to reduce the appearance of fine lines and wrinkles while protecting against sun damage and strengthening the skin's natural barrier. ",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 48,
        name:  "CeraVe Hydrating Hyaluronic Acid Serum 30ml",
        category: "skincare",
        brand: "CeraVe",
        price: 5955,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71uDl3vRVpL._AC_UL960_FMwebp_QL65_.jpg.jpeg",
        description: "CeraVe Skin Renewing Day Cream 50g is a non-comedogenic, anti-aging moisturizer formulated with encapsulated retinol and Broad Spectrum SPF 30 sunscreen. It is designed to reduce the appearance of fine lines and wrinkles while protecting against sun damage and strengthening the skin's natural barrier. ",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 49,
        name:  "CeraVe Skin Renewing Day Cream 50",
        category: "skincare",
        brand: "CeraVe",
        price: 5300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71LvHy956RL._AC_UL960_FMwebp_QL65_.jpg",
        description: "CeraVe Skin Renewing Day Cream with SPF 30 is an anti-aging, non-comedogenic moisturizer formulated to reduce fine lines and wrinkles while providing broad-spectrum sun protection. Its 50g size is designed for daily facial use",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 50,
        name:  "CeraVe AM Facial Moisturizing Lotion AM 89ml",
        category: "skincare",
        brand: "CeraVe",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71rtlzt1U1L._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe AM Facial Moisturizing Lotion is a lightweight, non-comedogenic moisturizer designed to hydrate and protect the skin while providing broad-spectrum sun protection. Its 89ml size is perfect for daily use.",
        badge: "New Arrival",
        rating: 4.8
    },
    {
        id: 51,
        name:  "CeraVe Hyaluronic Acid Serum 30ml",
        category: "skincare",
        brand: "CeraVe",
        price: 3500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71uDl3vRVpL._AC_UL960_FMwebp_QL65_.jpg.jpeg",
        description: "CeraVe Hyaluronic Acid Serum is a lightweight, non-comedogenic serum designed to provide intense hydration and improve the skin's texture. Its 30ml size is perfect for daily use.",
        badge: "New Arrival",
        rating: 4.8
    },
    {
        id: 52,
        name:  "CeraVe Skin Renewing Gel Oil 30ml",
        category: "skincare",
        brand: "CeraVe",
        price: 1890,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71w3JhvgwqL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Skin Renewing Gel Oil is a lightweight, non-comedogenic gel oil designed to provide hydration and improve the skin's texture. Its 30ml size is perfect for daily use.",
        badge: "New Arrival",
        rating: 4.8
    },
    {
        id: 53,
        name:  "CeraVe Hydrating Mineral Sunscreen Medium Shear Tint 50ml",
        category: "skincare",
        brand: "CeraVe",
        price: 1890,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71Wd8Hpbk4L._AC_UL800_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Hydrating Mineral Sunscreen is a lightweight, non-comedogenic sunscreen designed to provide broad-spectrum sun protection while hydrating the skin. Its 50ml size is perfect for daily use.",
        badge: "New Arrival",
        rating: 4.8
    },
    {
        id: 54,
        name:  "CeraVe Ultra-Light Moisturizing Lotion 52ml",
        category: "skincare",
        brand: "CeraVe",
        price: 4500,
        originalPrice: 5000,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71YNk4P-rEL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Ultra-Light Moisturizing Lotion is a lightweight, non-comedogenic moisturizer designed to provide hydration without clogging pores. Its 52ml size is perfect for daily use.",
        badge: "New",
        rating: 4.8
    },
    {
        id: 55,
        name:  "CeraVe Diabetics Dry Skin Relief 236ml",
        category: "skincare",
        brand: "CeraVe",
        price: 3000,
        originalPrice: 4500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/71ZHaRrp2AL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Diabetics Dry Skin Relief is a lightweight, non-comedogenic moisturizer designed to provide hydration without clogging pores. Its 236ml size is perfect for daily use.",
        badge: "New",
        rating: 4.8
    },
    {
        id: 56,
        name:  "CeraVe Acne Foaming Cream Cleanser 150",
        category: "skincare",
        category: "acne",
        brand: "CeraVe",
        price: 3100,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/81OQHXYinzL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Acne Foaming Cream Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 150ml size is perfect for daily use.",
        badge: "New",
        rating: 4.8
    },
    {
        id: 57,
        name:  "CeraVe Balancing Air Foam Cleanser 237ml",
        category: "skincare",
        brand: "CeraVe",
        price: 3100,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/613NlNZ+gBL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Acne Foaming Cream Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 150ml size is perfect for daily use.",
        badge: "New",
        rating: 4.8
    },
    {
        id: 58,
        name:  "CeraVe Renewing SA Cleanser 473ml",
        category: "skincare",
        brand: "CeraVe",
        price: 4515,
        originalPrice: 5500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/613XoGQZE9L._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Renewing SA Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 473ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 59,
        name:  "CeraVe Gentle Hydrating Shampoo 355ml",
        category: "soaps and cleansers",
        brand: "CeraVe",
        price: 1515,
        originalPrice: 2500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/613XoGQZE9L._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Gentle Hydrating Shampoo is a lightweight, non-comedogenic shampoo designed to cleanse the hair without stripping its natural moisture. Its 355ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 60,
        name:  "CeraVe Intensive Moisturizing Lotion 473ml",
        category: "skincare",
        brand: "CeraVe",
        price: 3230,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/618MnXYuiWL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Intensive Moisturizing Lotion is a rich, non-comedogenic moisturizer designed to hydrate and restore the skin's natural barrier. Its 473ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 61,
        name:  "CeraVe Acne Clay-to-Foam Cleanser 118ml",
        category: "acne",
        brand: "CeraVe",
        price: 3230,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/710tW-jQW5L._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Acne Clay-to-Foam Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 118ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 62,
        name:  "CeraVe Hydrating Foaming Oil Cleanser 562ml",
        category: "soaps and cleansers",
        brand: "CeraVe",
        price: 3230,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/710tW-jQW5L._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Hydrating Foaming Oil Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 562ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 62,
        name:  "CeraVe Hydrating Foaming Oil Cleanser 562ml",
        category: "skincare",
        brand: "CeraVe",
        price: 3230,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/710tW-jQW5L._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Hydrating Foaming Oil Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 562ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 63,
        name:  "CeraVe Acne Control Cleanser 237ml",
        category: "acne",
        brand: "CeraVe",
        price: 3600,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/713XbsnceQL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Acne Control Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 236ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 64,
        name:  "CeraVe Acne Foaming Cream Cleanser 236ml",
        category: "acne",
        brand: "CeraVe",
        price: 3600,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/713XbsnceQL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Acne Foaming Cream Cleanser is a lightweight, non-comedogenic cleanser designed to remove dirt and oil without stripping the skin. Its 236ml size is perfect for daily use.",
        badge: "NEW",
        rating: 4.9
    },
     {
        id: 65,
        name:  "CeraVe Hydrating Make-up Removing Plant Based Wipes 25's",
        category: "acne",
        brand: "CeraVe",
        price: 2400,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/713XbsnceQL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Hydrating Make-up Removing Plant Based Wipes are gentle, effective wipes designed to remove make-up and impurities without irritating the skin. Each pack contains 25 wipes.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 66,
        name:  "CeraVe Baby Kit",
        category: "babycare",
        brand: "CeraVe",
        price: 6500,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/CeraVe Baby Kit.webp",
        description: "CeraVe Hydrating Make-up Removing Plant Based Wipes are gentle, effective wipes designed to remove make-up and impurities without irritating the skin. Each pack contains 25 wipes.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 67,
        name:  "CeraVe Hydrating Make-up Removing Plant Based Wipes 25's",
        category: "acne",
        brand: "CeraVe",
        price: 2400,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/713XbsnceQL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Hydrating Make-up Removing Plant Based Wipes are gentle, effective wipes designed to remove make-up and impurities without irritating the skin. Each pack contains 25 wipes.",
        badge: "NEW",
        rating: 4.9
    },
     {
        id: 68,
        name:  "CeraVe Hydrating Make-up Removing Plant Based Wipes 25's",
        category: "acne",
        brand: "CeraVe",
        price: 2400,
        originalPrice: 3500,
        image: "Photos/Pewa Dawa Images/Skincare/Cerave/713XbsnceQL._AC_UL960_FMwebp_QL65_.jpg.webp",
        description: "CeraVe Hydrating Make-up Removing Plant Based Wipes are gentle, effective wipes designed to remove make-up and impurities without irritating the skin. Each pack contains 25 wipes.",
        badge: "NEW",
        rating: 4.9
    },
    {
        id: 200,
        name:  "Avalife Femiflora Capsules 30_s",
        category: "supplements",
        brand: "CeraVe",
        price: 5955,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Pro biotic supplement/Avalife Femiflora Capsules 30_s.JPG",
        description: "CeraVe Skin Renewing Day Cream 50g is a non-comedogenic, anti-aging moisturizer formulated with encapsulated retinol and Broad Spectrum SPF 30 sunscreen. It is designed to reduce the appearance of fine lines and wrinkles while protecting against sun damage and strengthening the skin's natural barrier. ",
        badge: "best seller",
        rating: 4.8
    },
     {
        id: 201,
        name:  "Cardioace Heart Support Capsules 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/Cardioace_original_front_small_3454c3f9-fd57-4f7f-abd7-5baea72294d5.png",
        description: "Cardioace Heart Support Capsules are specially formulated to support heart health in men. Each capsule contains a blend of vitamins, minerals, and herbal extracts known to promote cardiovascular function.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 202,
        name:  "Cinafen Cinamen & Fenugreek Capsules 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/cinafen_front_CTUCF060T1WL1E_resized_393db610-be0c-43a8-baec-b6d15b3a592c.png",
        description: "Cinafen Cinamen & Fenugreek Capsules are specially formulated to support men's health. Each capsule contains a blend of natural ingredients known to promote hormonal balance and overall well-being.",
        badge: "best seller",
        rating: 4.8
    },
     {
        id: 203,
        name:  "Immunace Extra Protection 28's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/CTIMM030T13WL2ERSmall.png",
        description: "Immunace Extra Protection Capsules are specially formulated to support men's health. Each capsule contains a blend of natural ingredients known to promote hormonal balance and overall well-being.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 204,
        name:  "Feroglobin Capsules 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/feroglobin_capsules_front_CTFER030C8UK11E.png",
        description: "Feroglobin capsules are an iron supplement formulated by Vitabiotics to help support red blood cell and hemoglobin formation. It contains a gentle, slow-release form of iron, along with zinc and B vitamins, to reduce tiredness and fatigue while remaining gentle on the stomach.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 205,
        name:  "Feroglobin Effervescent Iron Tablets 20's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/feroglobin-fizzresized.png",
        description: "Feroglobin effervescent iron tablets are an iron supplement formulated by Vitabiotics to help support red blood cell and hemoglobin formation. It contains a gentle, slow-release form of iron, along with zinc and B vitamins, to reduce tiredness and fatigue while remaining gentle on the stomach.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 206,
        name:  "Feroglobin Liquid 500ml",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/feroglobin-liquid-front-CTFER200L7WL6E_resized.png",
        description: "Feroglobin liquid is an iron supplement formulated by Vitabiotics to help support red blood cell and hemoglobin formation. It contains a gentle, slow-release form of iron, along with zinc and B vitamins, to reduce tiredness and fatigue while remaining gentle on the stomach.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 207,
        name:  "Feroglobin Liquid 500ml",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/feroglobin-liquid-front-CTFER200L7WL6E_resized.png",
        description: "Feroglobin liquid is an iron supplement formulated by Vitabiotics to help support red blood cell and hemoglobin formation. It contains a gentle, slow-release form of iron, along with zinc and B vitamins, to reduce tiredness and fatigue while remaining gentle on the stomach.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 208,
        name:  "Feroglobin Liquid Plus 500ml",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1570,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/feroglobin-liquid-plus_CTFER200L5WL10E.png",
        description: "Feroglobin Liquid Plus is a dietary supplement from Vitabiotics that provides a liquid iron formula with extra nutrients to support energy, vitality, and immune function. It is a more advanced version of the original Feroglobin formula, containing additional ingredients like Coenzyme Q10 and Siberian Ginseng.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 209,
        name:  "Hairffollic Him Advanced 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1570,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/haiffollic_him_advanced_front_CTHFM060C1T1WL2ER_resized.png",
        description: "Hairffollic Him Advanced is a dietary supplement from Vitabiotics designed to support hair health in men. It contains a blend of vitamins, minerals, and botanical extracts to nourish hair follicles and promote healthy hair growth.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 210,
        name:  "Vitabiotics Immunace Original 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/immunace_original_front_CTIMM030T12WL1ER_resized.png",
        description: "Immunace Original is a dietary supplement from Vitabiotics designed to support the immune system. It contains a blend of vitamins, minerals, and antioxidants to help maintain overall health and well-being.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 211,
        name:  "Vitabiotics Jointace Active Magnet 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/Jointace_Active_Magnet_Front_CTJON018G1BT6E_resized.png",
        description: "Jointace Active Magnet is a dietary supplement from Vitabiotics designed to support joint health. It contains a blend of vitamins, minerals, and herbal extracts to help maintain healthy joints and mobility.",
        badge: "best seller",
        rating: 4.8
    },
    {
        id: 212,
        name:  "Vitabiotics Jointace Omega 3 Supplements 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/jointace_omega_3_front_CTJON030C3WL1ER_resized.png",
        description: "Vitabiotics Jointace Omega-3 Supplements (30 capsules) are a micronutrient formula designed to support joint health, especially for those with an active lifestyle. The capsules contain a mix of omega-3 oils, glucosamine, and several vitamins and minerals.",
        badge: "Approved",
        rating: 4.8
    },
    {
        id: 213,
        name:  "Vitabiotics Jointace Sport 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/jointace_sport_front_CTJON030T14WL7E_resized.png",
        description: "Vitabiotics Jointace Sport (30 capsules) is a specialized formula designed to support joint health and mobility in active individuals. It contains a blend of omega-3 oils, glucosamine, and essential vitamins and minerals.",
        badge: "Approved",
        rating: 4.8
    },
    {
        id: 214,
        name:  "Vitabiotics Jointace Collagen 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/JointaceCollagen__Front__CTJON030T12WL11E.png",
        description: "Vitabiotics Jointace Collagen (30 capsules) is a specialized formula designed to support joint health and mobility in active individuals. It contains a blend of collagen, glucosamine, and essential vitamins and minerals.",
        badge: "Approved",
        rating: 4.8
    },
    {
        id: 215,
        name:  "Jointace Fizz Effervescent Tablets 20's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/jointacefizz_004.png",
        description: "Vitabiotics Jointace Fizz (20 effervescent tablets) is a specialized formula designed to support joint health and mobility in active individuals. It contains a blend of collagen, glucosamine, and essential vitamins and minerals.",
        badge: "Approved",
        rating: 4.8
    },
    {
        id: 216,
        name:  "JointaceMax Updated Pack 84's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 4500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/JointaceMaxUpdatedPackFront_resized.png",
        description: "Vitabiotics JointaceMax (84 tablets) is a comprehensive formula designed to support joint health and mobility in active individuals. It contains a blend of collagen, glucosamine, and essential vitamins and minerals.",
        badge: "Approved",
        rating: 4.8
    },
    {
        id: 218,
        name:  "Vitabiotics Neuromind Original ",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/neuromind_original_front_CTNEM030T9WL1E_resized.png",
        description: "Vitabiotics JointaceMax (84 tablets) is a comprehensive formula designed to support joint health and mobility in active individuals. It contains a blend of collagen, glucosamine, and essential vitamins and minerals.",
        badge: "Approved",
        rating: 4.8
    },
    {
        id: 219,
        name:  "Vitabiotics Neuromind Plus Original 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 3500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/neuromind_plus_front_CTNEM056C4T9WL1E_resized.png",
        description: "Vitabiotics JointaceMax (84 tablets) is a comprehensive formula designed to support joint health and mobility in active individuals. It contains a blend of collagen, glucosamine, and essential vitamins and minerals.",
        badge: "",
        rating: 4.8
    },
    {
        id: 220,
        name:  "Osteocare Chewable 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/Osteocare_Chewable_Front_CTOST030T17WL9E_resized.png",
        description: "Osteocare Chewable is a nutritional supplement manufactured by Vitabiotics that provides calcium and other co-factors, including vitamin D, magnesium, and zinc, to support bone and muscle health. It comes in an orange and peppermint flavored chewable tablet form, making it a suitable alternative for individuals who have difficulty swallowing pills.",
        badge: "",
        rating: 4.8
    },
    {
        id: 221,
        name:  "Osteocare Original Tablets 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/osteocare_original_front_CTOST030T28WL1E_resized.png",
        description: "Osteocare Original is a nutritional supplement manufactured by Vitabiotics that provides calcium and other co-factors, including vitamin D, magnesium, and zinc, to support bone and muscle health. It comes in an orange and peppermint flavored chewable tablet form, making it a suitable alternative for individuals who have difficulty swallowing pills.",
        badge: "approved",
        rating: 4.8
    },
    {
        id: 222,
        name:  "Osteocare Plus Glocosamine & Chondroitin 60's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 3100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/OsteocareGluc-Chond__Front__CTOST060T18WL8E_44038d1f-45f7-4799-ac70-8013ff20ce7d.png",
        description: " Osteocare Plus Glucosamine & Chondroitin 60' is a 60-tablet nutritional supplement by Vitabiotics designed to support overall bone and cartilage health. It is a comprehensive formula combining the standard Osteocare bone health nutrients with ingredients that benefit joint health",
        badge: "null",
        rating: 4.8
    },
    {
        id: 223,
        name:  " Vitabiotics Cardioace Plus Capsules ",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 5500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/preview-gallery-Cardioace_Plus__Front__CTCAR060C2WL8E.png",
        description: "Cardioace Plus is a dietary supplement made by Vitabiotics designed to support cardiovascular health and help maintain normal cholesterol levels. It comes in a 60-capsule pack, not a 30-capsule pack. It is an enhanced version of the original Cardioace formula ",
        badge: "",
        rating: 4.8
    },
    {
        id: 224,
        name:  " Vitabiotics Cardioace Plus Capsules ",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 5500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/preview-gallery-Cardioace_Plus__Front__CTCAR060C2WL8E.png",
        description: "Cardioace Plus is a dietary supplement made by Vitabiotics designed to support cardiovascular health and help maintain normal cholesterol levels. It comes in a 60-capsule pack, not a 30-capsule pack. It is an enhanced version of the original Cardioace formula ",
        badge: "",
        rating: 4.8
    },
     {
        id: 225,
        name:  " Vitabiotics Cardioace Max Capsules 84's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 6500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/preview-lightbox-Cardioace_Max__Front__CTCAR084C2C1WL2E.png",
        description: " Vitabiotics Cardioace Max is an advanced food supplement designed to support heart health and circulation. As the highest strength product in the Cardioace range, it uses a dual-capsule formula to provide maximum nutritional support",
        badge: "",
        rating: 4.8
    },
    {
        id: 226,
        name:  "Ultra Vitamin D 2000IU",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/Ultra_Vitaimin_D_2000IU_Front_Small_5cfe219f-0ffa-4bcd-803a-3e0fdb818eb8_1.png",
        description: "Ultra Vitamin D 2000 IU is an 'extra strength' vitamin D3 supplement, commonly sold by brands like Vitabiotics. The 2000 IU (International Units) dosage is higher than the typical daily recommendation for many people and is intended to help build up vitamin D reserves, especially during seasons with limited sun exposure.",
        badge: "",
        rating: 4.8
    },
    {
        id: 227,
        name:  "Vitabiotics Ultra Vitamin K2 Capsules 60's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/ultra_vitamin_K2_front_CTUVK060T1WL1E_resized.png",
        description: "Vitabiotics Ultra Vitamin K2 is a dietary supplement designed to support bone health and normal blood clotting. It provides a daily dose of 150 µg of vitamin K2 in the form of menaquinone-7 (MK-7), which is a highly bioavailable and long-lasting form of the vitamin",
        badge: "",
        rating: 4.8
    },
    {
        id: 228,
        name:  " Wellman 70 Plus 30's ",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/wellman_70_front_CTWEL030T18WL1ER_resized.png",
        description: "Wellman 70+ is a multivitamin and mineral supplement designed by Vitabiotics to support the nutritional needs of men aged 70 and over. The once-a-day tablet is formulated to assist with overall health, vitality, and key areas of aging.",
        badge: "",
        rating: 4.8
    },
    {
        id: 229,
        name:  " Wellman Conception Max 84's ",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 1600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/wellman_conception_max_front_CTWEL084C4T28WL1E_resized.png",
        description: "Wellman Conception Max is a dietary supplement designed to provide comprehensive nutritional support for male fertility and reproductive health. It is manufactured by Vitabiotics and formulated for men who are trying to conceive with their partner",
        badge: "",
        rating: 4.8
    },
    {
        id: 330,
        name:  " Wellman Max 84's ",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 3900,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/wellman_max_front_CTWEL084C6T23T1WL2ER_resized_1.png",
        description: "Wellman Max 84's are a 3-in-1 dietary supplement for men by the company Vitabiotics. The pack of 84 includes three different types of tablets and capsules, taken daily with a main meal, to provide a comprehensive range of nutrients for overall health and vitality",
        badge: "",
        rating: 4.8
    },
     {
        id: 331,
        name:  "Wellman Original Capsules 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2430,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/wellman_original_30_front_2D-CTWEL030T24WL1E_resized.png",
        description: "Wellman Original is a comprehensive, one-a-day multivitamin supplement for men, manufactured by Vitabiotics. Unlike general multivitamins, its formula is optimized for men's specific nutritional needs, supporting overall health and vitality during a hectic lifestyle. ",
        badge: "",
        rating: 4.8
    },
     {
        id: 332,
        name:  "Wellman Plus Capsules 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2430,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/wellman_plus_front_CTWEL056C6T24WL2ER_resized.png",
        description: "Wellman Plus is a dual-pack nutritional supplement for men, combining the comprehensive multivitamin and mineral formula of Wellman Original with capsules containing Omega-3, Omega-6, and Omega-9 fatty acids. It is manufactured by Vitabiotics. ",
        badge: "",
        rating: 4.8
    },
    {
        id: 333,
        name:  "Wellman Plus Capsules 30's",
        category: "men supplements",
        brand: "Vitabiotics",
        price: 2430,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Men Supplements/wellman_plus_front_CTWEL056C6T24WL2ER_resized.png",
        description: "Wellman Plus is a dual-pack nutritional supplement for men, combining the comprehensive multivitamin and mineral formula of Wellman Original with capsules containing Omega-3, Omega-6, and Omega-9 fatty acids. It is manufactured by Vitabiotics. ",
        badge: "",
        rating: 4.8
    },
    {
        id: 400,
        name:  "Hairfollic Her Advanced Capsules 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/hairfollic_her_front_CTHFW060C1T1WL2ER_resized.png",
        description: " Vitabiotics Hairfollic Her Advanced is a dietary supplement designed to provide comprehensive nutritional support for women's hair, skin, and nails. The product is a dual pack containing two formulations: micronutrient tablets and Beaulixir capsules, which are intended to work together.",
        badge: "",
        rating: 4.8
    },
    {
        id: 401,
        name:  "Hairfollic Her Advanced Capsules 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/HairfollicHerFront.png",
        description: " Vitabiotics Hairfollic Her  is a dietary supplement designed to provide comprehensive nutritional support for women's hair, skin, and nails. The product is a dual pack containing two formulations: micronutrient tablets and Beaulixir capsules, which are intended to work together.",
        badge: "",
        rating: 4.8
    },
    {
        id: 402,
        name:  "Jointace Omega 3 Capsules 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2080,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/jointace_omega_3_front_CTJON030C3WL1ER_resized.png",
        description: " Jointace Omega 3 Capsules 30's are a joint and bone health supplement made by Vitabiotics. They are formulated for individuals with an active lifestyle or those concerned with joint health as they age.",
        badge: "",
        rating: 4.8
    },
    {
        id: 403,
        name:  "Jointace Sport Tablets 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2150,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/jointace_sport_front_CTJON030T14WL7E_resized.png",
        description: " Jointace Sport 30's are tablets developed by Vitabiotics to support joint, cartilage, and bone health, especially for those with an active lifestyle. This pack contains 30 tablets, which is a 15-day supply based on the recommended dosage",
        badge: "",
        rating: 4.8
    },
    {
        id: 404,
        name:  "Menopace Max Tablets 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Menopace_Max_Small_16be7ba6-fde2-4ffa-acf1-6fee92558d6a.png",
        description: "Menopace Max is a dietary supplement by Vitabiotics designed to provide comprehensive nutritional support for women during and after menopause. The product is not available in a 30-tablet size, but rather comes in a pack of 84 capsules and tablets for 28 days of use. ",
        badge: "",
        rating: 4.8
    },
    {
        id: 405,
        name:  "Menopace Night Tablets 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/menopace_night_front_CTMEN030T18WL1E_resized_23dc475d-866e-4582-aec8-ceae1fdddca9.png",
        description: " Menopace Night Tablets 30's is a dietary supplement made by Vitabiotics for women during and after menopause who want added support for nighttime symptoms. It is a variant of the original Menopace formula, with extra ingredients designed to be taken in the evening ",
        badge: "",
        rating: 4.8
    },
    {
        id: 406,
        name:  "Menopace Calcium Tablets 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Menopacecalcium-pointyM.png",
        description: "Menopace Calcium is a comprehensive multivitamin supplement formulated by Vitabiotics to support women's health during and after menopause, with an added focus on bone density. The supplement combines the standard Menopace formula with higher levels of calcium, vitamin D, and soy isoflavones to help counter the natural bone mineral loss that occurs when estrogen levels decline.",
        badge: "",
        rating: 4.8
    },
    {
        id: 407,
        name:  "Menopace Original Tablets 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Menopaceoriginal-pointyM.png",
        description: "Menopace Original 30's are multivitamin and mineral supplements designed to provide nutritional support for women during and after menopause. The tablets are produced by the brand Vitabiotics and contain 22 nutrients, including soy isoflavones and key vitamins and minerals. They do not contain any drugs or hormones",
        badge: "",
        rating: 4.8
    },
    {
        id: 408,
        name:  "Menopace Plus Tablets 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/MenopacePlusFront_580x580_CTMEN056T16T4WL1ER.png",
        description: "Menopace Plus 30's, manufactured by Vitabiotics, is a dietary supplement designed to support women during and after menopause by providing a blend of vitamins, minerals, and plant-based botanical extracts. The 30's package likely refers to a 30-day supply, but the common retail pack is a dual pack containing a total of 56 tablets for 28 days.",
        badge: "",
        rating: 4.8
    },
    {
        id: 409,
        name:  "Menopace Red Clover Tablets+Capsules 30's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/MenopaceRedCloverFront_580x580_CTMEN056C1T16WL1ER.png",
        description: "Menopace Red Clover is a supplement from Vitabiotics that combines a comprehensive multivitamin tablet with a capsule containing red clover isoflavones and green tea extract. It is designed to provide nutritional support for women experiencing symptoms before, during, and after menopause.",
        badge: "",
        rating: 4.8
    },
    {
        id: 410,
        name:  "Perfectil Hair Crush Gummies",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/perfectil_hair_crush_gummies_front_BLPER060J2WL4E_resized.png",
        description: " Perfectil Hair Crush Gummies are a vegan, mixed-berry flavored vitamin supplement designed to support healthy hair, skin, and nails. Manufactured by Vitabiotics, this chewable formula is marketed as an alternative for people who have difficulty swallowing pills.",
        badge: "",
        rating: 4.8
    },
    {
        id: 411,
        name:  "Perfectil Hair Extra Support",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/perfectil_hair_front_CTPER060T17WL1ER_resized.png",
        description: " Perfectil Hair Extra Support is a specialized dietary supplement developed by Vitabiotics to provide intensive nutritional support for hair health. The formula is an enhancement of the original Perfectil supplement and is designed to nourish hair follicles from within, while also supporting skin and nails",
        badge: "",
        rating: 4.8
    },
    {
        id: 412,
        name:  "Perfectil Platinum Radiance",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/perfectil_radiance_front_CTPER030T14WL2ER_resized.png",
        description: "Perfectil Platinum Radiance Skin Time Defy is a beauty supplement from Vitabiotics that is formulated to support skin radiance and combat signs of aging from within. The Time Defy formula is designed to work at the cellular level by delivering nutrients through the bloodstream",
        badge:"",
        rating: 4.8
    },
    {
        id: 413,
        name:  "Perfectil Max 56's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Perfectilmax_c1b00fb3-cddc-48d4-849c-73bb3b3acf89.png",
        description: " Perfectil Max by Vitabiotics is a dual-pack supplement designed to provide maximum nutritional support for skin, hair, and nails. It comes with a multi-nutrient tablet and a specialized Nutri-dermal capsule, providing a more comprehensive formula than the original Perfectil. The product is a replacement for other daily multivitamins. ",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 414,
        name:  "Perfectil Max 56's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 4000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Perfectilmax_c1b00fb3-cddc-48d4-849c-73bb3b3acf89.png",
        description: " Perfectil Max by Vitabiotics is a dual-pack supplement designed to provide maximum nutritional support for skin, hair, and nails. It comes with a multi-nutrient tablet and a specialized Nutri-dermal capsule, providing a more comprehensive formula than the original Perfectil. The product is a replacement for other daily multivitamins. ",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 415,
        name:  "Perfectil Nails 60's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2394,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Perfectilnails_af2e3fbc-5f4d-40e1-a7e9-63f8a1e696d9.png",
        description: " The supplement Vitabiotics Perfectil Plus Nails 60 Tablets provides advanced nutrition with a specific focus on supporting nail health. In addition to a comprehensive multivitamin formula, it includes extra selenium, horsetail botanical extract, and Methyl Sulphonyl Methane (MSM). The product is a 30-day supply, with a recommended dosage of two tablets per day ",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 416,
        name:  "Pregnacare Breast Feeding Pack",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3520,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/pregnacare_breast_feeding_packshot_1028x1028_9c087962-0243-4374-8269-7d56920b4078_1.png",
        description: " Vitabiotics Pregnacare Breast-feeding is a dual-pack supplement designed for new mothers during the postnatal period and while breastfeeding. It contains a pack of postnatal micronutrient tablets and high-purity Omega-3 capsules ",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 417,
        name:  "Pregnacare Before Conception Tablets",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1700,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/pregnacare_conception_front_CTPRG030T43WL2ER_resized_1.png",
        description: " For women who are planning to conceive, the specific supplement is Pregnacare Conception. It is part of a range of Pregnacare supplements from the brand Vitabiotics that are formulated to support women at various stages, including before, during, and after pregnancy. ",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 418,
        name:  "Pregnacare  Conception Max Tablets 30's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1610,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Pregnacare_Conception_Max_Front_ab1bf531-cfe2-4cd0-a341-118a10616a94.png",
        description: "Vitabiotics Pregnacare Conception Max is a dietary supplement designed for women who are trying to conceive. The product provides a comprehensive blend of vitamins, minerals, and other nutrients intended to support female reproductive health. It is a more advanced formulation than the standard Pregnacare Conception tablets, containing a higher potency of certain ingredients and adding omega-3 DHA.",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 419,
        name:  "Pregnacare  Him & Her Conception Tablets 60's  ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 4950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Pregnacare_Him_Her.png",
        description: "Vitabiotics Pregnacare Him & Her Conception is a dual-pack nutritional supplement for couples trying to conceive. It combines tablets for women (Pregnacare Conception) with tablets for men (Wellman Conception), providing comprehensive vitamin and mineral support.",
        badge:"perfect",
        rating: 4.8
    },
    {
        id: 420,
        name:  "Pregnacare  Liquid 200ml",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1890,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/pregnacare_liquid_front_CTPRG200L1WL8E_resized.png",
        description: "The Vitabiotics Pregnacare Liquid 200ml is a multivitamin and mineral supplement designed for women who are trying to conceive, are currently pregnant, or are breastfeeding. It is formulated as a liquid for those who prefer not to swallow tablets and features an orange flavor.",
        badge:"",
        rating: 4.8
    },
    {
        id: 421,
        name:  "Pregnacare Max Tablets 56's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1890,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/pregnacare_max_front_CTPRG084C4T33WL2ER_resized_1.png",
        description: "Vitabiotics Pregnacare Max is a comprehensive nutritional supplement for pregnant women, designed to provide advanced support for both the mother and developing baby. The dual-pack formula includes multivitamin tablets and high-purity Omega-3 DHA capsules. ",
        badge:"",
        rating: 4.8
    },
    {
        id: 422,
        name:  "Pregnacare New Mum Post Natal Tablets 56's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2190,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Pregnacare_new_mum_front_small_a8e3d557-d53b-47f8-9824-b65219047885.png",
        description: "Vitabiotics Pregnacare New Mum is a postnatal supplement designed to support the nutritional needs of new mothers after childbirth. It contains a blend of micronutrients to help reduce tiredness and support hair and skin health, which can be affected by the physical demands of pregnancy and labor ",
        badge:"",
        rating: 4.8
    },
    {
        id: 423,
        name:  "Pregnacare Original Tablets 30's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1120,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/pregnacare_original_front_CTPRG030T32WLM1E_resized.png",
        description: " Vitabiotics Pregnacare Original tablets are a prenatal multivitamin specifically formulated to support women who are trying to conceive, are pregnant, or are breastfeeding. The once-a-day tablet contains 19 vitamins and minerals, including the recommended levels of folic acid and vitamin D",
        badge:"",
        rating: 4.8
    },
    {
        id: 424,
        name:  "Pregnacare Plus Omega-3 28 Tablets + Capsules  30's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2440,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/pregnacare_original_front_CTPRG030T32WLM1E_resized.png",
        description: "Pregnacare Plus Omega-3 Tablets is a dual-pack supplement by the brand Vitabiotics designed for use before conception, throughout pregnancy, and during breastfeeding. It combines a multivitamin tablet with an omega-3 DHA capsule.",
        badge:"",
        rating: 4.8
    },
    {
        id: 425,
        name:  "Pregnacare Gummies 60's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Pregnacaregummiesfront.png",
        description: "Vitabiotics Pregnacare Gummies are a vegan-friendly prenatal supplement designed for women from the start of trying to conceive and throughout all stages of pregnancy. They provide 17 essential vitamins and minerals in a chewable gummy format, which is an alternative for those who dislike swallowing tablets..",
        badge:"",
        rating: 4.8
    },
    {
        id: 426,
        name:  "Wellwoman 50+ Tablets 30's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2050,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/wellwoman_50_front_CTWEW030T5WL1ER_resized_1.png",
        description: "Vitabiotics Wellwoman 50+ is a multivitamin designed to provide nutritional support for women aged 50 and over. It contains 26 vitamins, minerals, and plant-derived nutrients formulated to help support vitality, heart, brain, and eye health.",
        badge:"",
        rating: 4.8
    },
    {
        id: 427,
        name:  "Wellwoman 70+ Tablets 30's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2348,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/wellwoman_70_front_CTWEW030T9WL1ER_resized.png",
        description: "Wellwoman 70+ is a dietary supplement specifically formulated by Vitabiotics to support the overall health and vitality of women aged 70 and over. The comprehensive formula includes 26 vitamins, trace elements, and other nutrients tailored for specific health areas, such as the brain, heart, and immune system. It is suitable for vegetarians and is free from gluten, salt, yeast, artificial colors, and preservatives",
        badge:"",
        rating: 4.8
    },
    {
        id: 428,
        name:  "Wellwoman Multi Vitamin Gummies 60's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/wellwoman_gummies_front_BLWEW060J1WL3E_resized.webp.png",
        description: "Vitabiotics Wellwoman Gummies 60s are vegan, berry-flavored gummy multivitamins designed to support the general health and vitality of women. They contain a blend of 22 vitamins and minerals, including evening primrose and starflower oils. This product is an alternative for those who dislike swallowing tablets",
        badge:"",
        rating: 4.8
    },
    {
        id: 429,
        name:  "Wellwoman Perimenopause ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2200,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/wellwoman_perimenopause_front_CTWEW030T18WL1E_resized.png",
        description: "Vitabiotics Wellwoman Gummies 60s are vegan, berry-flavored gummy multivitamins designed to support the general health and vitality of women. They contain a blend of 22 vitamins and minerals, including evening primrose and starflower oils. This product is an alternative for those who dislike swallowing tablets",
        badge:"",
        rating: 4.8
    },
    {
        id: 430,
        name:  "Wellwoman Plus Tablets 56's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 3000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/wellwoman_plus_front_CTWEW056C3T7WL2ER_resized.png",
        description: "Vitabiotics Wellwoman Plus Omega 3-6-9 is a dual-pack supplement for women that combines the brand's original Wellwoman multivitamin tablet with a high-purity Omega 3-6-9 capsule. It is formulated to provide all-around nutritional support for general vitality, energy levels, hormonal activity, and skin, hair, and nail health. The supplement is designed for women who lead hectic lifestyles and want to ensure their nutritional intake is covered. ",
        badge:"",
        rating: 4.8
    },
    {
        id: 431,
        name:  "Wellwoman Sport Tablets 30's ",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 2600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Wellwoman_Sport_Front_CTWEW030T14WL1ER_resized.png",
        description: "Wellwoman Sport and Fitness is a multivitamin and mineral supplement from Vitabiotics that is specifically designed for women with active lifestyles or those involved in sports. It contains a blend of 28 nutrients to support energy release, reduce fatigue, and provide overall nutritional support during and after physical activity.. ",
        badge:"",
        rating: 4.8
    },
    {
        id: 432,
        name:  "Wellwoman Energy Effervescent Tablets 10's",
        category: "women supplements",
        brand: "Vitabiotics",
        price: 1410,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/Women Supplements/Wellwomanlimetube.png",
        description: "Wellwoman Energy by Vitabiotics is an effervescent multivitamin supplement designed to provide an energy boost for women with busy, demanding lifestyles. The tablets dissolve in water to create a drink and are available in natural orange or lime flavors.",
        badge:"",
        rating: 4.8
    },
    {
        id: 501,
        name:  "Wellkid Vitamin D Gummies With Star Wars The Mandalorian 7-14yrs, 50's",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1410,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/BLWKD050J14WL1E_Small_bcd16088-ab65-4b19-b290-80b497da8a67.png",
        description: "Wellkid Vitamin D Gummies with Star Wars The Mandalorian are chewable gummies for children aged 7 to 14 years old. Made by Vitabiotics, the product is designed to support a child's bone and immune system health with a daily dose of vitamin D",
        badge:"",
        rating: 4.8
    },
    {
        id: 502,
        name:  "Wellkid 4-12Yrs Calcium Liquid 150ml",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/preview-gallery-Wellkid_Calcium-Liquid_Bottle__Front__CTWKD150L4WL7E.png",
        description: "Vitabiotics Wellkid Calcium Liquid 4–12 Years is a dietary supplement for children that provides a balanced combination of calcium, vitamin D, and other co-factors. It is designed to support the normal growth and development of bones in children aged 4 to 12. The supplement has a natural orange flavor and is dairy-free and fat-free",
        badge:"",
        rating: 4.8
    },
    {
        id: 503,
        name:  "Wellkid Multi Vitamin Liquid 4-12Yrs 150ml",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/preview-gallery-Wellkid_Multi-vit-Liquid_Bottle__Front__CTWKD150L5WL5E_2.png",
        description: "Vitabiotics Wellkid Multi Vitamin Liquid 4–12 Years is a dietary supplement for children that provides a balanced combination of calcium, vitamin D, and other co-factors. It is designed to support the normal growth and development of bones in children aged 4 to 12. The supplement has a natural orange flavor and is dairy-free and fat-free",
        badge:"",
        rating: 4.8
    },
    {
        id: 504,
        name:  "Wellkid 4-12Yrs Omega 3 Chewables 30's",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1950,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/preview-gallery-Wellkid_Omega-3-Chewable__front__CTWKD060C2WL2E.png",
        description:"The Wellkid Omega 3 Chewables by Vitabiotics are a dietary supplement for children aged 4 to 12, designed to provide essential fatty acids (EPA and DHA) and Vitamin D. The chewable capsules have a Jaffa orange flavor and are sweetened with tooth-friendly sweeteners like xylitol and sorbito",
        badge:"",
        rating: 4.8
    },
    {
        id: 505,
        name:  "Wellteen 13-19Yrs Her Plus 28tablets/28Capsules",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/preview-gallery-Wellteen_Her__Plus__CTWTN056C2T4WL2E.png",
        description:"Wellteen Her Plus 13-19 Yrs is a dual-pack nutritional supplement made by Vitabiotics for teenage girls and young women aged 13 to 19. It provides a comprehensive range of vitamins, minerals, and other nutrients, including a high-purity Omega-3 capsule, to support the demands of modern teenage life.",
        badge:"",
        rating: 4.8
    },
    {
        id: 506,
        name:  "Wellteen 13-19Yrs Him  28tablets/28Capsules",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2065,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/preview-gallery-Wellteen_Him__Front__CTWTN030T5WL2E.png",
        description:"Wellteen Him 13-19 Yrs is a vitamin and mineral supplement designed by Vitabiotics for teenage boys and young men. It provides nutritional support to help with the demands of a busy teenage lifestyle, such as studying, sports, and social events",
        badge:"",
        rating: 4.8
    },
    {
        id: 507,
        name:  "Wellteen 13-19Yrs Her  28tablets/28Capsules",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2465,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/preview-lightbox-Wellteen_Her__Front__CTWTN030T4WL3E.png",
        description:"Wellteen Her is a multivitamin supplement from Vitabiotics formulated for teenage girls and young women aged 13 to 19. It is designed to support the increased nutritional needs during this stage of development, especially when navigating studies, sports, and a busy social life",
        badge:"",
        rating: 4.8
    },
    
    {
        id: 508,
        name:  "Wellbaby Multivitamin Drops 4 to 24 Months 30ml ",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2065,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/wellbaby_multivitamin_drops_front_CTWBY030L14WL5E_resized.png",
        description:"The Wellbaby Multi-vitamin Drops by Vitabiotics are formulated to help safeguard the nutritional intake of babies and infants aged 4 to 24 months. They contain a balanced blend of 14 essential vitamins and minerals, including vitamins A, C, and D, and iron",
        badge:"",
        rating: 4.8
    },
    {
        id: 509,
        name:  "Wellbaby Multivitamin Liquid 150ml 6months-4yrs ",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2105,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/wellbaby_multivitamin_liquid_front_CTWBY150L13WL4E_4a62bacd-ae54-4be2-acdb-2c611de2f937_1.png",
        description:"Vitabiotics Wellbaby Multi-vitamin Liquid is a comprehensive nutritional supplement for babies and young children aged 6 months to 4 years. It contains 14 vitamins and minerals to support healthy physical growth, immunity, and brain development.",
        badge:"",
        rating: 4.8
    },
    {
        id: 510,
        name:  "Wellbaby Vitamin D Drops from birth-4yrs 30ml ",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2305,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/wellbaby_vitamin_d_drops_front_CTWBY030L10WL6E_resized_1.png",
        description:"The Vitabiotics Wellbaby Vitamin D Drops are a food supplement formulated for infants and young children from birth to 4 years of age. They are made with vitamin D3 in a natural olive oil base and include a syringe for easy administration",
        badge:"",
        rating: 4.8
    },
    {
        id: 511,
        name:  "Wellkid Immune Chewable Tabs 4-12Yrs 30s",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/Wellkid Immune Chewable Tabs 4-12Yrs 30_s.JPG",
        description:"The Vitabiotics Wellkid Immune Chewable (4-12 years) is a daily multivitamin and mineral supplement formulated to help support a child's nutritional intake. It is designed for children aged 4 to 12 years and comes in a natural orange and lemon flavor.",
        badge:"",
        rating: 4.8
    },
    {
        id: 512,
        name:  "Wellkid Multivitamin Liquid 4Yrs-12Yrs 150ml ",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1845,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/Wellkid Multivitamin Liquid 4Yrs-12Yrs 150ml jpg.jpg",
        description:"The Wellkid Multivitamin Liquid 150ml for children aged 4 to 12 is a supplement that provides 15 essential vitamins and minerals with a natural orange flavor. It is specifically designed to support the nutritional needs of growing children, including fussy eaters",
        badge:"",
        rating: 4.8
    },
    {
        id: 513,
        name:  "Wellkid Multi Vitamin Smart Chewable Tablets 30's",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1900,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/Wellkid_Multi-Vitamin_Chewable_Front_1.png",
        description:"The Vitabiotics Wellkid Multi-vitamin Smart Chewable is a dietary supplement designed for children aged 4 to 12 years to support their growth, cognitive function, and overall health. It provides a comprehensive range of 21 nutrients in a mixed fruit-flavored tablet",
        badge:"",
        rating: 4.8
    },
    {
        id: 514,
        name:  "Wellkid Soft Jelly Orange Pastilies 30's",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 1800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/wellkid_soft_jelly_orange_front_CTWKD030J8WL3E_resized.png",
        description:"The Vitabiotics Wellkid Soft Jelly Orange 30 Pastilles is a multivitamin supplement for children aged 4 to 12 years. Each pack contains 30 orange-flavored, sugar-free soft jelly pastilles.",
        badge:"",
        rating: 4.8
    },
    {
        id: 515,
        name:  "Wellteen Him Plus Tablets/Capsules 28's 13-19 Yrs",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2065,
        originalPrice: null,
        image:"Photos/Pewa Dawa Images/Children supplements/wellteen_him_plus_CTWTN056C2T5WL4E_front.png",
        deacription:"The Vitabiotics Wellteen Him Plus is a dual-pack supplement designed for teenagers and young men aged 13–19, combining a multivitamin and mineral tablet with an Omega-3 capsule. It is formulated to support the nutritional needs of teens with active social lives, demanding studies, and sports activities.",
        badge:"",
        rating: 4.8
    },
    {
        id: 516,
        name:  "Wellteen Her Multi Vitamin Gummies 60's ",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/WellteenHerFrontSmall.png",
        description:"The Wellteen Her Multi-vitamin Gummies 60s are a food supplement from the brand Vitabiotics designed for teenage girls and young women aged 13–19. The mixed-berry flavoured gummies provide 17 essential vitamins and minerals to support a busy teenage lifestyle.",
        badge:"",
        rating: 4.8
    },
    {
        id: 516,
        name:  "Wellteen Him Multi Vitamin Gummies 60's ",
        category: "children supplements",
        brand: "Vitabiotics",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Children supplements/WellteenHimFrontSmall.png",
        description:"The Wellteen Him Multi-vitamin Gummies 60s are a food supplement from the brand Vitabiotics designed for teenage boys and young men aged 13–19. The mixed-berry flavoured gummies provide 17 essential vitamins and minerals to support a busy teenage lifestyle.",
        badge:"",
        rating: 4.8
    },
    {
        id: 517,
        name:  " Now L-Cysteine 500mg 100's",
        category: "supplements",
        brand: "Now",
        price: 2000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Supplements/now supplements/0077_v10.png",
        description:"",
        badge:"",
        rating: 4.8
    },
    
    

    
    {
        id: 600,
        name:  "Nivea Anti Perspirant Pearl & Beauty Roll On 50ml  ",
        category: "women personal care",
        brand: "Nivea",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/0b84b5733934490e8b1c03585f600034-screen.webp",
        description:"The Nivea Pearl & Beauty Anti-Perspirant Roll-On 50ml is a deodorant designed to provide up to 48 hours of anti-perspirant protection. It features precious pearl extracts to even out skin tone and leave underarms feeling smooth. It is also formulated with 0% ethyl alcohol and is dermatologically tested.",
        badge:"",
        rating: 4.8
    },
    {
        id: 601,
        name:  "Nivea Anti Perspirant Pearl & Beauty Roll On 50ml  ",
        category: "women personal care",
        Brand: "Nivea",
        price: 400,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skincare/Nivea/0eecd1bfc27c405f987d3db257d07531-web_1010x1180_transparent_png.webp",
        description:"The Nivea Pearl & Beauty Anti-Perspirant Roll-On 50ml is a deodorant designed to provide up to 48 hours of anti-perspirant protection. It features precious pearl extracts to even out skin tone and leave underarms feeling smooth. It is also formulated with 0% ethyl alcohol and is dermatologically tested.",
        badge:"",
        rating: 4.8
    },

     {
        id: 700,
        name:  "Listerine Clinical Solution Mouthwash Breath Defence Smooth Mint 750ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/CL_Breath_Defense_-_1L.webp",
        description:"Listerine Clinical Solutions Breath Defence Zero Alcohol Mouthwash is an alcohol-free rinse that uses odor-neutralizing technology to provide long-lasting protection against bad breath. When used twice daily, it is designed to kill germs, purify odor molecules, and prevent bad breath for a full 24 hours",
        badge:"",
        rating: 4.8
    },
    {
        id: 701,
        name:  "Listerine Clinical Solution Mouthwash Enamel_Strength Alpine Mint 750ml",
        category: "oral-care",
        brand: "Listerine",
        price: 2500,
        originalPrice: "",
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/CL_Enamel_Strength_-_1L_6.webp",
        description:"The Listerine Mouthwash Enamel Strength Alpine Mint is an anticavity fluoride oral rinse from the Listerine Clinical Solutions product line. This mint-flavored mouthwash helps strengthen teeth, repair weakened enamel, and prevent cavities",
        badge:"",
        rating: 4.8
    },
    {
        id: 702,
        name:  "Listerine Clinical Solution Sensitive Teeth Fresh Mint 750ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/CL_Sensitive_Teeth_-_1L_1.webp",
        description:"The Listerine Clinical Solutions Sensitive Teeth Fresh Mint is an alcohol-free mouthwash that provides 24-hour protection and relief from tooth sensitivity. Its Crystal Block Technology forms crystals that physically block the exposed dentin tubules, which are the source of tooth sensitivity",
        badge:"",
        rating: 4.8
    },
    {
        id: 702,
        name:  "Listerine Clinical Solution Sensitive Teeth Fresh Mint 500ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/CL_Sensitive_Teeth_-_1L_1.webp",
        description:"The Listerine Clinical Solutions Sensitive Teeth Fresh Mint is an alcohol-free mouthwash that provides 24-hour protection and relief from tooth sensitivity. Its Crystal Block Technology forms crystals that physically block the exposed dentin tubules, which are the source of tooth sensitivity",
        badge:"",
        rating: 4.8
    },
    {
        id: 703,
        name:  "Listerine  Cool Mint Antiseptic Mouthwash 500ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 1500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Cool_Mint_-_1L.webp",
        description:"Listerine Cool Mint Antiseptic Mouthwash is a germ-killing mouthwash that is clinically proven to reduce plaque and gingivitis. It provides 24-hour protection with twice-daily use and leaves your mouth feeling clean and fresh",
        badge:"",
        rating: 4.8
    },
    {
        id: 704,
        name:  "Listerine  Cool Mint Mild Taste Mouthwash  500ml",
        category: "oral-care",
        brand: "Listerine",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Cool_Mint_Mild_Taste_-_1L_6.webp",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 705,
        name:  "Listerine  Cool Mint Mild Taste Mouthwash  250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1360,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Cool_Mint_Mild_Taste_-_1L_6.webp",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 706,
        name:  "Listerine FreshBurst Antiseptic Mouthwash 500ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 1925,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Fresh_Burst_-_1L.webp",
        description:"The Listerine FreshBurst Antiseptic Mouthwash in a 500ml bottle is a germ-killing mouthwash with a spearmint flavor. It provides 24-hour protection against germs that cause bad breath, plaque, and gingivitis when used twice daily.",
        badge:"",
        rating: 4.8
    },
    {
        id: 707,
        name:  "Listerine Fresh_Burst Antiseptic Mouthwash 250ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Fresh_Burst_-_1L.webp",
        description:"The Listerine FreshBurst Antiseptic Mouthwash in a 520ml bottle is a germ-killing mouthwash with a spearmint flavor. It provides 24-hour protection against germs that cause bad breath, plaque, and gingivitis when used twice daily.",
        badge:"",
        rating: 4.8
    },
    {
        id: 708,
        name:  "Listerine Gum Therapy Mouthwash 250ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Gum_Therapy_-_1L.webp",
        description:"Listerine Gum Therapy is an antiseptic mouthwash formulated to treat early signs of gum disease, such as bleeding, redness, and inflammation. When used as directed twice daily, it is accepted by the American Dental Association (ADA) to help prevent and reduce gingivitis and plaque. The formula contains a blend of four essential oils and is available in a Glacier Mint flavor.",
        badge:"",
        rating: 4.8
    },
    {
        id: 707,
        name:  "Listerine Total Care Mouthwash 250ml ",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Total_Care_-_1L.webp",
        description:"Listerine Total Care is a multi-benefit mouthwash designed to provide comprehensive oral hygiene. It strengthens tooth enamel, helps prevent cavities, and kills bad-breath germs. It is available in both alcohol and alcohol-free (Zero) formulas to suit different preferences",
        badge:"",
        rating: 4.8
    },
     {
        id: 708,
        name:  "Listerine Total Care Kids BerrySplash Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Total_Care_Kids_Berry_Splash_-_500L_7.webp",
        description:"The Listerine Total Care Kids Berry Splash Mouthwash is an alcohol-free, anticavity fluoride rinse for children six and older. It strengthens teeth and helps protect against cavities in hard-to-reach places. The Berry Splash flavor is designed to be kid-friendly. ",
        badge:"",
        rating: 4.8
    },
    {
        id: 709,
        name:  "Listerine Total Care Kids Bubble Blast Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Total_Care_Kids_Bubble_Blast_-_500L_6.webp",
        description:"Listerine Total Care Kids Bubble Blast Mouthwash is an alcohol-free and sugar-free anticavity fluoride rinse designed for children ages six and older. It features a bubblegum flavor to encourage kids to use it as part of their daily oral hygiene routine. ",
        badge:"",
        rating: 4.8
    },
    {
        id: 710,
        name:  "Listerine Total Care Kids Mint Shield Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1000,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Total_Care_Kids_Mint_Shield_-_500L_7.webp",
        description:"The Listerine Total Care Kids Mint Shield Mouthwash is an alcohol-free, anticavity mouthwash designed for children ages six and older. It strengthens teeth and freshens breath with a kid-approved mint flavor that isn't too strong",
        badge:"",
        rating: 4.8
    },
    {
        id: 711,
        name:  "Listerine  Total Care Mild Taste Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Total_Care_Mild_Taste_-_1L.webp",
        description:"The Listerine Total Care Mild Taste Mouthwash is an alcohol-free formula that offers a gentler alternative to regular Listerine while providing comprehensive oral health benefits. It uses a combination of fluoride, zinc chloride, and essential oils to provide 6-in-1 or 10-in-1 benefits depending on the regional formulation",
        badge:"",
        rating: 4.8
    },
    {
        id: 712,
        name:  "Listerine Ultraclean Antiseptic Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Ultraclean_-_1L.webp",
        description:"The Listerine Ultraclean Mouthwash is an antiseptic mouthwash available in a 250ml size, typically with a Cool Mint flavor. It is formulated to provide a dentist-clean feeling by fighting bacteria that cause bad breath, plaque, and gingivitis.",
        badge:"",
        rating: 4.8
    },
    {
        id: 713,
        name:  "Listerine Ultraclean Mild Taste Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 1300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Ultraclean_Mild_Taste_-_1L.webp",
        description:"The Listerine Ultraclean Mild Taste Mouthwash is an alcohol-free formula designed for individuals who find the intense, traditional Listerine mouthwashes too strong. It provides tartar control and helps kill germs that cause bad breath, all with a less overpowering flavor. This product is sometimes referred to as Listerine Ultraclean Zero Alcohol Tartar Control Mouthwas",
        badge:"",
        rating: 4.8
    },
    {
        id: 714,
        name:  "Listerine Watermelon Mint Mouthwash 250ml",
        category: "oral-care",
        brand: "Listerine",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Listerine all/Watermelon_Mint-mild.webp",
        description:"Get protection from germs that cause bad breath with LISTERINE® Watermelon Mint. This alcohol free oral rinse kills 99.9% of bad breath germs for a fresher and cleaner mouth versus brushing alone.Kills 99.9% of bad breath germs 24 hour protection from bad breath germs Mild, alcohol free formula for a refreshing clean and less intense tasteLimited edition watermelon mint flavored mouthwash, available exclusively at Pewa Dawa Available in 500mL pack size",
        badge:"",
        rating: 4.8
    },
    {
        id: 715,
        name:  "Sensodyne Pronamel Berry Kids 3-5Years ",
        category: "oral-care",
        brand: "Sensodyne",
        price: 2500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Sensodyne all/berry_v3_1028x324_1.png",
        description:"Get protection from germs that cause bad breath with LISTERINE® Watermelon Mint. This alcohol free oral rinse kills 99.9% of bad breath germs for a fresher and cleaner mouth versus brushing alone.Kills 99.9% of bad breath germs 24 hour protection from bad breath germs Mild, alcohol free formula for a refreshing clean and less intense tasteLimited edition watermelon mint flavored mouthwash, available exclusively at Pewa Dawa Available in 500mL pack size",
        badge:"",
        rating: 4.8
    },
    {
        id: 716,
        name:  "Colgate Charcoal Gentle Clean 120g",
        category: "oral-care",
        brand: "Colgate",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-charcoal-gentle-clean.png",
        description:"The Colgate Charcoal Gentle Clean is a charcoal toothpaste with activated charcoal, fluoride, and a mint flavor. The activated charcoal helps to remove stains and impurities for whiter teeth and fresher breath",
        badge:"",
        rating: 4.9
    },
    {
        id: 717,
        name:  "Colgate Herbal Salt 140",
        category: "oral-care",
        brand: "Colgate",
        price: 330,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-herbal-salt1.jpg.jpeg",
        description:"Colgate Herbal With Salt is a toothpaste that uses a blend of natural herbs and salt, alongside Colgate's oral science, to promote strong teeth and healthy gums. It helps prevent cavities, freshens breath, and may contain ingredients such as eucalyptus, ginger, tea tree, or citrus extracts to support overall oral hygiene for the whole family.  ",
        badge:"new",
        rating: 4.7
    },
    {
        id: 718,
        name:  "Colgate Kids Bubble Fruit 2-5-years 65g ",
        category: "oral-care",
        brand: "Colgate",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-kids-bubble-fruit-2-5-years_1.png",
        description:"The Colgate Kids Bubble Fruit toothpaste is designed for children ages 2-5 and comes in a 65g size. It provides clinically proven protection against cavities with a fluoride formula.",
        badge:"",
        rating: 4.8
    },
    {
        id: 719,
        name:  "Colgate Maxfresh Clean Mint Green 130g",
        category: "oral-care",
        brand: "Colgate",
        price: 350,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-maxfresh-clean-mint-green-ke.png",
        description:"Colgate MaxFresh Clean Mint 130g is a gel toothpaste with unique cooling crystals that dissolve as you brush, providing an invigorating and long-lasting minty freshness. It helps freshen breath, fight cavities with its fluoride formula, and whitens teeth by removing surface stains. The Clean Mint flavor offers a refreshing experience and contributes to overall oral health for a confident smile. ",
        badge:"",
        rating: 4.8
    },
    {
        id: 720,
        name:  "Colgate Maxfresh Spicy Fresh 130g",
        category: "oral-care",
        brand: "Colgate",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-maxfresh-spicy-fresh-130g-ke_1.png",
        description:"The Colgate Maxfresh Spicy Fresh toothpaste is a red gel toothpaste containing cooling crystals that dissolve while brushing, providing an intense, fresh, and slightly spicy mint flavour",
        badge:"",
        rating: 4.8
    },
    {
        id: 721,
        name:  "Colgate Natural Extracts Lemon 100g ",
        category: "oral-care",
        brand: "Colgate",
        price: 480,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-natural-extracts-lemon.png",
        description:"The Colgate Natural Extracts Ultimate Fresh toothpaste with Lemon Oil and Aloe Extracts is available in a 100g size. It offers a refreshing and energizing citrus-mint flavor for everyday oral care.",
        badge:"new",
        rating: 4.8
    },
    {
        id: 722,
        name:  "Colgate Optic White 75ml ",
        category: "oral-care",
        brand: "Colgate",
        price: 590,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-optic-white-ke.png",
        description:"Colgate Optic White is a line of dental products featuring toothpastes, pens, mouthwash, and toothbrushes designed for at-home teeth whitening. Most products in the line contain hydrogen peroxide, an enamel-safe ingredient also used by dental professionals, which removes stains from below the tooth's surface for deeper whitening. ",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 723,
        name:  "Colgate Sensitive Pro Relief Enamel Strength 75ml",
        category: "oral-care",
        brand: "Colgate",
        price: 600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-sensitive-pro-relief-enamel-strength.png",
        description:"The Colgate Sensitive Pro-Relief Enamel Strength 75ml toothpaste provides instant and lasting relief from tooth sensitivity by using a special formula to seal the pathways to sensitive nerves. It helps to remineralize and strengthen enamel against daily acid attacks, giving long-term protection with regular use",
        badge:"new",
        rating: 4.8
    },
    {
        id: 724,
        name:  "Colgate Sensitive Pro-Relief Gum Care 75ml",
        category: "oral-care",
        brand: "Colgate",
        price: 679,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-sensitive-pro-relief-gum-care.png",
        description:"The Colgate Sensitive Pro-Relief Gum Care toothpaste is designed to provide immediate and lasting relief from tooth sensitivity while also strengthening gums to prevent recession. Its key ingredient is the patented Pro-Argin technology, which helps to seal the exposed nerve endings that cause sensitivity pain",
        badge:"",
        rating: 4.8
    },
    {
        id: 725,
        name:  "Colgate Total 12 Hours  Protection Clean-mint 75ml",
        category: "oral-care",
        brand: "Colgate",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-total-12-tp-clean-mint-thumbnail-new.jpg.jpeg",
        description:"Colgate® Total® 12 provides 12-Hour Germ Protection. It helps protect against germs and support your mouth's natural defenses. The breakthrough formula of Colgate® Total® 12 with natural ingredients, Zinc, and Arginine provides 12-hour Germ Protection.",
        badge:"",
        rating: 4.8
    },
    {
        id: 726,
        name:  "Colgate Total 12 Hours Protection Vitamin C 75ml",
        category: "oral-care",
        brand: "Colgate",
        price: 990,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-total-12-tp-vitamin-c-thumbnail-new.jpg.jpeg",
        description:" Introducing Colgate Total 12 Vitamin C, Multi-benefit Toothpaste. Its breakthrough formula has been clinically proven to help fight germs and supports your mouth's natural defences. Colgate Total provides 12 hour germ protection* for your whole family thanks to natural ingredients like zinc and arginine.",
        badge:"",
        rating: 4.8
    },
    {
        id: 727,
        name:  "Colgate Total Active Prevention Charcoal 75ml",
        category: "oral-care",
        brand: "Colgate",
        price: 600,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-total-active-prevention-charcoal.jpg",
        description:"The Colgate Total Active Prevention Charcoal Deep Clean Toothpaste uses activated charcoal to help remove surface stains for whiter teeth and offers 12-hour antibacterial protection for your whole mouth.",
        badge:"new",
        rating: 4.8
    },
    {
        id: 728,
        name:  "Colgate Total Active Prevention Clean-mint 75ml",
        category: "oral-care",
        brand: "Colgate",
        price: 300,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-total-active-prevention-clean-mint-en.jpg",
        description:"The Colgate Total Active Prevention Clean-mint 75ml toothpaste is a multi-benefit toothpaste that protects your whole mouth by fighting bacteria on your teeth, tongue, cheeks, and gums. The formula, which includes stannous fluoride and sodium fluoride, provides up to 12 hours of antibacterial protection after four weeks of continued use",
        badge:"",
        rating: 4.8
    },
    {
        id: 729,
        name:  "Colgate Total Active Prevention Advanced Whitening 75ml ",
        category: "oral-care",
        brand: "Colgate",
        price: 595,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-total-toothpaste-whitening-pack-ke.jpg_1.jpeg",
        description:"Colgate Total Active Prevention Advanced Whitening is a multi-benefit toothpaste that offers 12-hour antibacterial protection and is formulated to remove surface stains for a whiter smile. It helps prevent new stains and removes existing ones while also addressing several other oral health concerns",
        badge:"new",
        rating: 4.8
    },
    {
        id: 729,
        name:  "Colgate Triple Action 35g",
        category: "oral-care",
        brand: "Colgate",
        price: 100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/colgate-triple-action.png",
        description:"Colgate Triple Action is a toothpaste that offers three core benefits: maximum cavity protection with fluoride, help with whiter teeth by removing surface stains, and fresh breath. It also promotes healthy gums and provides a deep clean feeling, making it suitable for daily use by the whole family. The toothpaste is available in a mint flavor and often comes in multi-color stripes",
        badge:"",
        rating: 4.8
    },
    {
        id: 730,
        name:  "Colgate Maximun Cavity Protection Value Pack 150ml",
        category: "oral-care",
        brand: "Colgate",
        price: 339,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate all/maximun-cavity-protection-value-pack.png",
        description:"The Colgate Maximum Cavity Protection Value Pack is a bundled offering of toothpaste designed to strengthen teeth and protect against cavities. The exact contents of the pack can vary by retailer and region, but it typically includes multiple tubes of the Colgate Maximum Cavity Protection toothpaste.",
        badge:"offer",
        rating: 4.8
    },
     {
        id: 731,
        name:  "Colgate 360-charcoal-black Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 500,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-360-charcoal-black.png",
        description:"The Colgate 360 Charcoal is a line of manual and battery-powered toothbrushes featuring charcoal-infused, tapered bristles designed for a deep and gentle clean. The charcoal-infused bristles are intended to remove surface stains and absorb impurities. ",
        badge:"new",
        rating: 4.8
    },
    {
        id: 732,
        name:  "Colgate 360 Charcoal Medium Toothbrushes-2pack",
        category: "oral-care",
        brand: "Colgate",
        price: 339,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-360-charcoal-medium.jpg.jpeg",
        description:" Colgate 360 Charcoal Medium Toothbrush is a manual toothbrush designed to provide a whole mouth clean with charcoal-infused, medium-firm bristles",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 733,
        name:  "Colgate-anticavity Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-anticavity-toothbrush.png",
        description:"Colgate does not produce a specific toothbrush with anticavity ingredients, as anticavity properties generally come from toothpaste with fluoride. However, Colgate offers several toothbrushes designed with features that help remove plaque and food particles, which are the root causes of cavities",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 734,
        name:  "Colgate Double Action-2-pack Toothbrushes",
        category: "oral-care",
        brand: "Colgate",
        price: 150,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-double-action-2-pack.png",
        description:"The Colgate Double Action toothbrush is a manual toothbrush designed to provide a comprehensive cleaning for your teeth, gums, cheeks, and tongue. It features a large, dual-head design with V-shaped bristles and a tongue cleaner for a deep clean and fresh breath.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 735,
        name:  "Colgate Double Action-4-pack Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 339,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-double-action-4-pack_1.png",
        description:"The Colgate Double Action toothbrush is a manual toothbrush designed to provide a comprehensive cleaning for your teeth, gums, cheeks, and tongue. It features a large, dual-head design with V-shaped bristles and a tongue cleaner for a deep clean and fresh breath.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 736,
        name:  "Colgate double-action-charcoal Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 100,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-double-action-charcoal.png",
        description:"The Colgate Double Action toothbrush is a manual toothbrush designed to provide a comprehensive cleaning for your teeth, gums, cheeks, and tongue. It features a large, dual-head design with V-shaped bristles and a tongue cleaner for a deep clean and fresh breath.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 737,
        name:  "Colgate Double Action Herbal-2-pack Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 150,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-double-action-herbal-2-pack.jpg_1.jpeg",
        description:"The Colgate Double Action toothbrush is a manual toothbrush designed to provide a comprehensive cleaning for your teeth, gums, cheeks, and tongue. It features a large, dual-head design with V-shaped bristles and a tongue cleaner for a deep clean and fresh breath.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 738,
        name:  "Colgate Extra Clean Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 239,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-extra-clean_1.png",
        description:"The Colgate Extra Clean toothbrush is a manual toothbrush designed for a thorough, all-around mouth clean, including hard-to-reach areas and the tongue. It's available in soft, medium, and firm bristle options. The product is a budget-friendly and widely available option for daily oral care",
        badge:"",
        rating: 4.8
    },
    {
        id: 739,
        name:  "Colgate Kids Batman-6-years Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 110,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-kids-batman-6-years.png",
        description:"The Colgate Kids Batman-6-years toothbrush is a manual toothbrush designed to provide a comprehensive cleaning for your teeth, gums, cheeks, and tongue. It features a large, dual-head design with V-shaped bristles and a tongue cleaner for a deep clean and fresh breath.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 740,
        name:  "Colgate Kids Jungle Dinosaur-2-5-years Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 260,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-kids-jungle-dinosaur-2-5-years_1.png",
        description:"The Colgate Kids Jungle Dinosaur toothbrush is designed for children ages 2-5 who have all their baby teeth and are developing molars. It features a small head and extra-soft bristles to be gentle on sensitive gums and small teeth, and it includes a suction cup for fun, upright storage. ",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 741,
        name:  "Colgate Kids Jungle Unicorn-2-5-years Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 260,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-kids-jungle-unicorn-2-5-years_1.png",
        description:"The Colgate Kids Jungle Unicorn toothbrush is designed for children ages 2-5 who have all their baby teeth and are developing molars. It features a small head and extra-soft bristles to be gentle on sensitive gums and small teeth, and it includes a suction cup for fun, upright storage.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 742,
        name:  "Colgate Total Active Prevention Whitening Toothbrush",
        category: "oral-care",
        brand: "Colgate",
        price: 550,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-total-active-prevention-whitening-toothbrush.jpg_1.jpeg",
        description:"The Colgate Total Active Prevention Toothbrush comes in several manual and battery-powered models, all designed to fight bacteria that cause plaque, gingivitis, and bad breath. The key features include high-density bristles and floss-tip bristles to reach deeper between teeth and along the gumline.",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 743,
        name:  "Colgate Zig-zag Toothbrush Charcoal 4 Pack ",
        category: "oral-care",
        brand: "Colgate",
        price: 550,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-zig-zag-toothbrush-charcoal_1.png",
        description:"The Colgate Zig Zag Charcoal Toothbrush features V-shaped multi-angle cross-bristles with charcoal infusion for deep cleaning between teeth and removing plaque. It includes a raised cleaning tip for back teeth and a soft tongue cleaner to remove odor-causing germs. The end-rounded bristles are gentle on gums, while the overall design offers a comfortable grip and superior control for effective oral hygiene",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 744,
        name:  "Colgate Zig-zag Toothbrush  4 Pack",
        category: "oral-care",
        brand: "Colgate",
        price: 550,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-zig-zag-toothbrush.png",
        description:"The Colgate Zig Zag  Toothbrush features V-shaped multi-angle cross-bristles with charcoal infusion for deep cleaning between teeth and removing plaque. It includes a raised cleaning tip for back teeth and a soft tongue cleaner to remove odor-causing germs. The end-rounded bristles are gentle on gums, while the overall design offers a comfortable grip and superior control for effective oral hygiene",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 745,
        name:  "Colgate Zigzag Charcoal Medium Toothbrush-3-pack",
        category: "oral-care",
        brand: "Colgate",
        price: 460,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-zigzag-charcoal-medium-toothbrush-3-pack.jpg.jpeg",
        description:"The Colgate Zigzag Charcoal Medium Toothbrush features multi-angle, cross-bristles with charcoal infusions designed to effectively clean plaque from between your teeth. It also includes a soft tongue cleaner on the back of the brush head to remove odor-causing bacteria. ",
        badge:"offer",
        rating: 4.8
    },

    {
        id: 730,
        name:  "Colgate Zigzag Charcoal Medium Toothbrush-6-pack",
        category: "oral-care",
        brand: "Colgate",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Oral health/Colgate Brushes/colgate-zigzag-toothbrush-medium-6-pack.jpg_1.jpeg",
        description:"The Colgate Zigzag Charcoal Medium Toothbrush features multi-angle, cross-bristles with charcoal infusions designed to effectively clean plaque from between your teeth. It also includes a soft tongue cleaner on the back of the brush head to remove odor-causing bacteria",
        badge:"offer",
        rating: 4.8
    },
    {
        id: 800,
        name:  "Diprosalic Ointment 30g ",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Diprosalic Ointment 3_-0.05_ w-v 30g.JPG",
        description:"",
        badge:"offer",
        rating: 4.8
    },
     {
        id: 801,
        name:  "Diprosalic Ointment 10g ",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Diprosalic Ointment 10g.webp",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 802,
        name:  "Intamine Cream 25g ",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Intamine Cream 25g jpg.jpg",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 803,
        name:  " Mebo Herbal Ointment 15g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Mebo Herbal Ointment 15g.JPG",
        description:"",
        badge:"",
        rating: 4.8
    },
        {
        id: 804,
        name:  " Mebo Herbal Ointment 30g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Mebo Herbal Ointment 30g.JPG",
        description:"",
        badge:"",
        rating: 4.8
    },
       {
        id: 805,
        name:  " Mediven Cream 15g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Mediven Cream 15g jpg.jpg",
        description:"",
        badge:"",
        rating: 4.8
    },
     {
        id: 806,
        name:  " Mediven Ointment 15g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Mediven Ointment 15g.jpg",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 807,
        name:  " Mediven-S Ointment",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Mediven-S Ointment 15g jpg.jpg",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 808,
        name:  "Niacin B Gel Pump 50g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Niacin B Gel Pump 50g.JPG",
        description:"",
        badge:"",
        rating: 4.8
    },
   
     {
        id: 809,
        name:  " Norash Cream 20g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Norash Cream 20g.png",
        description:"",
        badge:"",
        rating: 4.8
    },
     {
        id: 810,
        name:  "Oilatum Emollient 250ml",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Oilatum Emollient 250ml.JPG",
        description:"",
        badge:"",
        rating: 4.8
    },
    
    {
        id: 811,
        name:  "Oilatum Junior Cream 150g ",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Oilatum Junior Cream 150g.JPG",
        description:"",
        badge:"",
        rating: 4.8
    },
    {
        id: 812,
        name:  "Sudocream 250g ",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Sudocream 250g.jpg",
        description:"",
        badge:"",
        rating: 4.8
    },
        {
        id: 813,
        name:  "Sudocream 400g",
        category: "skin treatment",
        brand: "MSD",
        price: 800,
        originalPrice: null,
        image: "Photos/Pewa Dawa Images/Skin Treatment and Ointments/Sudocream 400g.JPG",
        description:"",
        badge:"",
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
        badge: "",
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
  "image": "Pewa Dawa/project/Photos/Pewa Dawa Images/TABLETS.JPG",
  "description": "Maltex Original 500g – malt-based nutritious beverage for energy and wellness.",
  "badge": null,
  "rating": 4.6
},
{
  "id": 720,
  "name": "Durex Extra Safe Condoms 3's",
  "category": "contraceptives",
  "price": 685.0,
  "originalPrice": 700,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Extra Safe 3_s.JPG",
  "description": "Durex Extra Safe Condoms 3's – thicker, lubricated condoms designed for extra protection and comfort. Trusted quality for safe and pleasurable intimacy.",
  "badge": null,
  "rating": 4.6,
  "longDescription":"Enjoy peace of mind with Durex Extra Safe Condoms 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 721,
  "name": "Durex featherlite Condoms 3's",
  "category": "contraceptives",
  "price": 685.0,
  "originalPrice": 700,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Featherlite 3_s.JPG",
  "description": "Durex featherlite Condoms 3's – thicker, lubricated condoms designed for extra protection and comfort. Trusted quality for safe and pleasurable intimacy.",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Durex Extra Safe Condoms 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 722,
  "name": "Durex featherlite Condoms 12's",
  "category": "contraceptives",
  "price": 2000,
  "originalPrice": 2100,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Featherlite 12_s jpg.jpg",
  "description": "Durex featherlite Condoms 3's – thicker, lubricated condoms designed for extra protection and comfort. Trusted quality for safe and pleasurable intimacy.",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Durex Extra Safe Condoms 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 723,
  "name": "Durex Condoms Perfoma 12's",
  "category": "contraceptives",
  "price": 600,
  "originalPrice": 700,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Performa 3_s.JPG",
  "description": "Durex featherlite Condoms 3's – thicker, lubricated condoms designed for extra protection and comfort. Trusted quality for safe and pleasurable intimacy.",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Durex Extra Safe Condoms 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 724,
  "name": "Durex Condoms Featherlite Ultra 3_s",
  "category": "contraceptives",
  "price": 600,
  "originalPrice": 700,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Featherlite Ultra 3_s.PNG",
  "description": "Enjoy peace of mind with Durex condoms featherlite ultra  3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Durex Extra Safe Condoms 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 725,
  "name": "Condoms Pleasure Me 3_s",
  "category": "contraceptives",
  "price": 600,
  "originalPrice": 700,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Pleasure Me 3_s.JPG",
  "description": "Enjoy peace of mind with Durex condoms featherlite ultra  3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Condoms Pleasure Me 3_s. 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 726,
  "name": "Durex Play Cherry 50ml",
  "category": "intimate care",
  "price": 1200,
  "originalPrice": 1400,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Play Cherry 50ml.JPG",
  "description": "Durex Play Cherry 50ml – silky-smooth, fruity-flavored lubricant for enhanced pleasure. Sugar-free, safe to use with condoms, and gentle on the skin.",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Condoms Pleasure Me 3_s. 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 727,
  "name": "Durex Play Feel 50ml",
  "category": "intimate care",
  "price": 1200,
  "originalPrice": 1400,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Play Feel 50ml.JPG",
  "description": "Durex Play Feel 50ml – silky-smooth, fruity-flavored lubricant for enhanced pleasure. Sugar-free, safe to use with condoms, and gentle on the skin.",
  "badge": null,
  "rating": 4.6,
  "long Description":"Enjoy peace of mind with Condoms Pleasure Me 3_s. 3's, specially designed for couples who want added protection without compromising on comfort. Made with slightly thicker latex and extra lubrication, these condoms provide a secure fit while ensuring a smooth and pleasurable experience."
},
{
  "id": 728,
  "name": "Durex Play Massage 2in1 Aloevera 200ml",
  "category": "intimate care",
  "price": 2100,
  "originalPrice": 2400,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Play Massage 2in1 Aloevera 200ml.JPG",
  "description": "Durex Play Massage 2in1 Aloe Vera 200ml – soothing massage gel and intimate lubricant enriched with Aloe Vera for silky smooth pleasure and skin hydration..",
  "badge": null,
  "rating": 4.6,
},
{
  "id": 729,
  "name": "Durex Play Tingling 50ml",
  "category": "intimate care",
  "price": 2100,
  "originalPrice": 2400,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Play Tingling 50ml jpg.jpg",
  "description": " Durex Play Tingling – soothing massage gel and intimate lubricant enriched with Aloe Vera for silky smooth pleasure and skin hydration..",
  "badge": null,
  "rating": 4.6,
},
{
  "id": 730,
  "name": "Durex Play Tingling 50ml",
  "category": "intimate care",
  "price": 2100,
  "originalPrice": 2400,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Play Tingling 50ml.png",
  "description": " Durex Play Tingling – soothing massage gel and intimate lubricant enriched with Aloe Vera for silky smooth pleasure and skin hydration..",
  "badge": null,
  "rating": 4.6,
},



{
  "id": "pwd-003",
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
  "id":"719",
  "name": "Durex Extra Safe Condoms 3's",
  "category": "contraceptives",
  "price": 600.0,
  "originalPrice": null,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Extra Safe 3_s.JPG",
  "description": "Durex Extra Safe Condoms 3's – thicker condoms for added safety during intercourse.",
  "badge": null,
  "rating": 4.7
},
{
  "id":"721",
  "name": "Durex featherlite Condoms 3's",
  "category": "contraceptives",
  "price": 600.0,
  "originalPrice": null,
  "image": "Photos/Pewa Dawa Images/Contraceptives/Durex Condoms Featherlite 3_s.JPG",
  "description": "Durex Extra Safe Condoms 3's – thicker condoms for added safety during intercourse.",
  "badge": null,
  "rating": 4.7
},
]


// 🔎 Find product by ID
function findProductById(id) {
  return products.find(p => p.id === id);
}

// 🚀 Load product into product.html
function loadProductData() {
  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get("id"));
  const product = findProductById(productId);

  if (!product) {
    document.querySelector(".product-container").innerHTML = "<p>Product not found.</p>";
    return;
  }

  // Update product info
  document.getElementById("productTitle").textContent = product.name;
  document.getElementById("productCategory").textContent = product.category;
  document.getElementById("breadcrumbCategory").textContent = product.category;
  document.getElementById("breadcrumbProduct").textContent = product.name;
  document.getElementById("currentPrice").textContent = `KES ${product.price.toLocaleString()}`;
  document.getElementById("originalPrice").textContent = product.originalPrice 
    ? `KES ${product.originalPrice.toLocaleString()}` 
    : "";
  document.getElementById("productDescription").textContent = product.description;
  document.getElementById("productSku").textContent = product.sku;
  document.getElementById("productBrand").textContent = product.brand;

  // Badge
  document.getElementById("productBadge").textContent = product.badge || "New";

  // Rating
  document.getElementById("ratingText").textContent = `(${product.rating}) reviews`;

  // Load main image
  document.getElementById("mainImage").src = product.images[0];
  document.getElementById("mainImage").alt = product.name;

  // Load thumbnails
  const gallery = document.getElementById("thumbnailGallery");
  gallery.innerHTML = "";
  product.images.forEach(img => {
    const thumb = document.createElement("img");
    thumb.src = img;
    thumb.classList.add("thumbnail");
    thumb.alt = product.name;
    thumb.onclick = () => changeMainImage(img);
    gallery.appendChild(thumb);
  });
}

// Change main image when thumbnail clicked
function changeMainImage(src) {
  document.getElementById("mainImage").src = src;
}

// Run on page load
document.addEventListener("DOMContentLoaded", loadProductData);

 // Initialize product page
 
        function initProductPage() {
            loadProductData();
            loadThumbnails();
            loadRelatedProducts();
            updateCartCount();
        }
       
        function loadProductData() {
            // Get product ID from URL parameters or localStorage
            const urlParams = new URLSearchParams(window.location.search);
            let productId = urlParams.get('id') || localStorage.getItem('currentProductId');
            if (productId) {
                productId = parseInt(productId);
                // Load product from the main products array (from script.js)
                const foundProduct = findProductById(productId);
                if (foundProduct) {
                    // Update productData with real data
                    productData.id = foundProduct.id;
                    productData.name = foundProduct.name;
                    productData.category = foundProduct.category;
                    productData.price = foundProduct.price;
                    productData.originalPrice = foundProduct.originalPrice || foundProduct.price * 1.2;
                    productData.description = foundProduct.description;
                    productData.rating = foundProduct.rating;
                    productData.images = [foundProduct.image, foundProduct.image, foundProduct.image]; // Use same image 3 times
                    productData.sku = `PWD-${foundProduct.id.toString().padStart(3, '0')}`;
                    productData.features = [
                        'High-quality ingredients',
                        'Clinically tested',
                        'Safe and effective',
                        'Third-party certified'
                    ];
                }
            }
            
            // Load product data into the page
            document.getElementById('productTitle').textContent = productData.name;
            document.getElementById('productCategory').textContent = productData.category;
            document.getElementById('breadcrumbCategory').textContent = productData.category;
            document.getElementById('breadcrumbProduct').textContent = productData.name;
            document.getElementById('currentPrice').textContent = `KES ${productData.price.toLocaleString()}`;
            document.getElementById('originalPrice').textContent = `KES ${productData.originalPrice.toLocaleString()}`;
            document.getElementById('productDescription').textContent = productData.description;
            document.getElementById('productSku').textContent = productData.sku;
            document.getElementById('metaCategory').textContent = productData.category;
            document.getElementById('productBrand').textContent = productData.brand;
            document.getElementById('mainImage').src = productData.images[0];
            document.getElementById('mainImage').alt = productData.name;
            
            // Update rating display
            updateRatingDisplay(productData.rating);
            
            // Update features
            const featuresContainer = document.getElementById('productFeatures');
            featuresContainer.innerHTML = productData.features.map(feature => `<li>${feature}</li>`).join('');
            
            // Update stock status
            const stockStatus = document.getElementById('stockStatus');
            if (productData.inStock) {
                stockStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>In Stock - Ready to ship</span>';
                stockStatus.className = 'stock-status';
            } else {
                stockStatus.innerHTML = '<i class="fas fa-times-circle"></i><span>Out of Stock</span>';
                stockStatus.className = 'stock-status out-of-stock';
                document.getElementById('addToCartBtn').disabled = true;
            }
        }

        function loadThumbnails() {
            const thumbnailGallery = document.getElementById('thumbnailGallery');
            thumbnailGallery.innerHTML = productData.images.map((image, index) => 
                `<img src="${image}" alt="Product thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${image}', this)">`
            ).join('');
        }

        function changeMainImage(imageSrc, thumbnail) {
            document.getElementById('mainImage').src = imageSrc;
            document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
            thumbnail.classList.add('active');
        }

        function updateQuantity(change) {
            const quantityInput = document.getElementById('quantityInput');
            let currentQuantity = parseInt(quantityInput.value);
            let newQuantity = currentQuantity + change;
            
            if (newQuantity < 1) newQuantity = 1;
            if (newQuantity > 10) newQuantity = 10;
            
            quantityInput.value = newQuantity;
        }

        function addToCart() {
            const quantity = parseInt(document.getElementById('quantityInput').value);
            
            // Create cart item with enhanced data structure matching script.js
            const cartItem = {
                id: parseInt(productData.id.replace('pwd-', '')), // Convert to numeric ID
                name: productData.name,
                price: productData.price,
                originalPrice: productData.originalPrice,
                image: productData.images[0],
                category: productData.category,
                description: productData.description,
                badge: null, // Could be determined based on product properties
                rating: productData.rating,
                quantity: quantity
            };

            // Get existing cart
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            
            // Check if item already exists (flexible comparison)
            const existingItemIndex = cart.findIndex(item => item.id == cartItem.id);
            
            if (existingItemIndex > -1) {
                cart[existingItemIndex].quantity += quantity;
            } else {
                cart.push(cartItem);
            }
            
            // Save cart
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update cart count
            updateCartCount();
            
            // Show notification
            showNotification(`${productData.name} added to cart!`, 'success');
            
            // Animate button
            const btn = document.getElementById('addToCartBtn');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i><span>Added!</span>';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
            }, 2000);
        }

        function toggleWishlist() {
            const btn = event.target.closest('.wishlist-btn');
            const icon = btn.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                btn.style.color = 'var(--error)';
                showNotification('Added to wishlist!', 'success');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                btn.style.color = '';
                showNotification('Removed from wishlist!', 'success');
            }
        }

        function showTab(tabName) {
            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Remove active class from all tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected tab content
            document.getElementById(tabName).classList.add('active');
            
            // Add active class to clicked button
            event.target.classList.add('active');
        }

        function loadRelatedProducts() {
            const relatedProducts = [
                {
                    id: 'pwd-002',
                    name: 'Vitamin D3 Supplement',
                    price: 850,
                    image: 'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg',
                    category: "supplements"
                },
                {
                    id: 'pwd-003',
                    name: 'Omega-3 Fish Oil',
                    price: 1100,
                    image: 'https://images.pexels.com/photos/4047074/pexels-photo-4047074.jpeg',
                    category: "supplements"
                },
                {
                    id: 'pwd-004',
                    name: 'Probiotics Complex',
                    price: 950,
                    image: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg',
                    category: "supplements"
                }
            ];

            const relatedGrid = document.getElementById('relatedProducts');
            relatedGrid.innerHTML = relatedProducts.map(product => `
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                    </div>
                    <div class="product-content">
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-footer">
                            <div class="product-price">
                                <span class="current-price">KES ${product.price.toFixed(2)}</span>
                            </div>
                            <button class="add-to-cart-btn" onclick="quickAddToCart('${product.id}')">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function quickAddToCart(productId) {
            // This would normally fetch product data by ID
            showNotification('Product added to cart!', 'success');
            updateCartCount();
        }

        function updateCartCount() {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            const cartCount = document.getElementById('cartCount');
            if (cartCount) {
                cartCount.textContent = totalItems;
            }
        }

        function showNotification(message, type) {
            const notification = document.createElement('div');
            notification.className = `notification ${type} show`;
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Initialize page when DOM is loaded
        document.addEventListener('DOMContentLoaded', initProductPage);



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
    let currentIndex = 10;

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
        case 'brand':
            filteredProducts.sort((a, b) => a.brand.localeCompare(b.brand));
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
        <div class="product-card" data-aos="fade-up" data-aos-delay="${(index % 4) * 100}" onclick="viewProduct(${product.id})" style="cursor: pointer;">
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
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id});">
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
        button.style.background = 'var(--success-color, #25c690ff)';
        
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
        'baby care': 'Baby Care',
        'medicine': 'Medicine',
        'prescription': 'Prescription medications'
    
    };
    return categoryNames[category] || category;
}



// Get badge text
function getBadgeText(badge) {
    const badgeTexts = {
        'bestseller': 'Best Seller',
        'new': 'New',
        'sale': 'Sale',
        'popular':'Popular',
        'leak proof':'leak proof'

        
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

// Navigate to product detail page
function viewProduct(productId) {
    // Store the product ID in localStorage for the product page to retrieve
    localStorage.setItem('currentProductId', productId);
    
    // Navigate to product page
    window.location.href = 'product.html?id=' + productId;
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
    const maxSuggestions = 2;
    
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
