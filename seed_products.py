import json

products = [
    {
        "name": "Enkindle Mosquito Repellent Perfume Candle",
        "slug": "mosquito-repellent-perfume-candle",
        "tagline": "For the Undisturbed Evening",
        "category": "Luxury Candles",
        "price_bdt": 1500,
        "fragrance": "Citronella · Lemongrass · Cedar",
        "description": "When the evening calls for calm, the last thing you want is the distraction of mosquitoes.",
        "description_extra": [
            "Enkindle Mosquito Repellent Perfume Candle transforms protection into a luxurious evening ritual. Crafted in a premium 220 ML glass vessel with a natural wooden wick, it fills your space with a soft, soothing atmosphere while helping keep mosquitoes away. It's not just about protection—it's about creating uninterrupted moments of comfort, warmth, and presence.",
            "Designed for modern homes, bedrooms, balconies, reading corners, cafés, patios, and intimate gatherings, this candle lets you enjoy every moment without compromising the ambience you love.",
            "Because at Enkindle, protection should feel as beautiful as the ritual itself."
        ],
        "capacity": "220 ML",
        "wax_type": "Natural Soy",
        "wick_type": "Natural Wooden Wick",
        "burn_time": "45+ Hours",
        "smoke_info": "Clean & Even Burn",
        "badge": "Sanctuary Must-Have",
        "is_featured": True
    },
    {
        "name": "Enkindle Sleep Bliss Perfume Candle",
        "slug": "sleep-bliss-perfume-candle",
        "tagline": "For the Quiet Return",
        "category": "Luxury Candles",
        "price_bdt": 1000,
        "fragrance": "Lavender · Soft Musk · Warm Vanilla",
        "description": "Some nights ask for silence. Others ask for a gentle invitation to let go.",
        "description_extra": [
            "Enkindle Sleep Bliss Perfume Candle is designed to transform your bedtime into a quiet evening ritual. Crafted with a natural wooden wick and housed in a premium glass vessel, it fills your space with a calming fragrance that encourages your mind to slow down and your surroundings to soften.",
            "Whether you're ending a long day, reading before bed, journaling, or simply enjoying a moment of stillness, Sleep Bliss creates an atmosphere where rest feels intentional—not rushed.",
            "Light the flame. Dim the noise. Let your evening return to you."
        ],
        "capacity": "220 ML",
        "wax_type": "Natural Soy",
        "wick_type": "Natural Wooden Wick",
        "burn_time": "45+ Hours",
        "smoke_info": "Clean & Even Burn",
        "badge": "Evening Ritual",
        "fragrance_mood": "A soft, comforting fragrance designed for slow evenings, peaceful bedrooms, and moments of quiet self-return.",
        "seo_title": "Enkindle Sleep Bliss Perfume Candle | Luxury Wooden Wick Candle 220 ML",
        "seo_description": "Experience peaceful evenings with the Enkindle Sleep Bliss Perfume Candle. A premium 220 ML wooden wick candle crafted to create a calm, luxurious atmosphere for bedtime rituals and quiet moments.",
        "seo_keywords": "Sleep Bliss Candle, Sleep Candle Bangladesh, Relaxation Candle, Wooden Wick Candle Bangladesh, Luxury Perfume Candle, Bedroom Candle, Self Care Candle, Bedtime Candle, Premium Scented Candle Bangladesh, Enkindle Sleep Bliss, Luxury Home Fragrance, Candle for Relaxation, Luxury Gift Candle"
    }
]

print(json.dumps(products))
