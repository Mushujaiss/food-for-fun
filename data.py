# ─── Database: 8 Meal Options ────────────────────────────────────────────────
MEALS = [
    {
        "id": 1,
        "title": "Grilled Salmon Power Bowl",
        "category": "High Protein",
        "health_goals": ["muscle_gain", "weight_loss", "heart_health"],
        "macros": {"calories": 520, "protein": 42, "carbs": 38, "fat": 18, "fiber": 8},
        "description": (
            "Atlantic salmon fillet over a bed of quinoa and roasted sweet potato, "
            "topped with steamed broccoli, edamame, and a sesame-ginger dressing. "
            "Rich in omega-3s and complete amino acids."
        ),
        "ingredients": ["1 (6 oz) Salmon fillet", "1/2 cup Quinoa", "1 small Sweet potato", "1/2 cup Broccoli florets", "1/4 cup Edamame", "2 tbsp Sesame-ginger dressing"],
        "instructions": ["Preheat oven to 400°F (200°C).", "Roast diced sweet potato for 20 mins.", "Cook quinoa according to package.", "Grill or pan-sear salmon for 4-5 mins per side.", "Assemble bowl and drizzle with dressing."],
        "image_emoji": "🐟",
        "prep_time": "25 min",
        "difficulty": "Medium",
        "tags": ["gluten-free", "dairy-free", "omega-3"],
    },
    {
        "id": 2,
        "title": "Mediterranean Chickpea Salad",
        "category": "Plant-Based",
        "health_goals": ["weight_loss", "gut_health", "anti_inflammatory"],
        "macros": {"calories": 380, "protein": 16, "carbs": 52, "fat": 12, "fiber": 14},
        "description": (
            "Crispy roasted chickpeas with cucumber, cherry tomatoes, kalamata olives, "
            "red onion, and feta cheese drizzled with extra-virgin olive oil and lemon. "
            "Packed with plant protein and antioxidants."
        ),
        "ingredients": ["1 can Chickpeas, rinsed", "1 cup Cherry tomatoes, halved", "1/2 Cucumber, diced", "1/4 cup Kalamata olives", "1/4 cup Feta cheese", "Olive oil & lemon juice"],
        "instructions": ["Roast chickpeas at 400°F for 15 mins until crispy.", "Chop all vegetables.", "Toss chickpeas and vegetables in a large bowl.", "Dress with olive oil, lemon juice, salt, and pepper.", "Top with crumbled feta."],
        "image_emoji": "🥗",
        "prep_time": "15 min",
        "difficulty": "Easy",
        "tags": ["vegetarian", "high-fiber", "antioxidants"],
    },
    {
        "id": 3,
        "title": "Turkey & Avocado Lettuce Wraps",
        "category": "Low Carb",
        "health_goals": ["weight_loss", "muscle_gain", "energy_boost"],
        "macros": {"calories": 310, "protein": 34, "carbs": 9, "fat": 16, "fiber": 5},
        "description": (
            "Lean ground turkey seasoned with cumin and chili, served in crisp romaine "
            "cups with sliced avocado, diced mango salsa, and a drizzle of sriracha lime sauce. "
            "Low-calorie, high-satiety meal."
        ),
        "ingredients": ["8 oz Lean ground turkey", "Romaine lettuce leaves", "1/2 Avocado, sliced", "1/4 cup Mango salsa", "1 tbsp Taco seasoning", "Sriracha sauce"],
        "instructions": ["Brown ground turkey in a skillet.", "Add taco seasoning and a splash of water, simmer for 5 mins.", "Wash and dry romaine leaves.", "Fill leaves with turkey, top with avocado and salsa.", "Drizzle with sriracha before serving."],
        "image_emoji": "🌯",
        "prep_time": "20 min",
        "difficulty": "Easy",
        "tags": ["low-carb", "gluten-free", "keto-friendly"],
    },
    {
        "id": 4,
        "title": "Overnight Oat Parfait",
        "category": "Balanced",
        "health_goals": ["energy_boost", "gut_health", "heart_health"],
        "macros": {"calories": 430, "protein": 18, "carbs": 62, "fat": 11, "fiber": 9},
        "description": (
            "Rolled oats soaked overnight in almond milk, layered with Greek yogurt, "
            "mixed berries, chia seeds, honey, and a sprinkle of granola. "
            "Sustained energy release and probiotic-rich for gut health."
        ),
        "ingredients": ["1/2 cup Rolled oats", "1/2 cup Almond milk", "1/2 cup Greek yogurt", "1/4 cup Mixed berries", "1 tbsp Chia seeds", "1 tsp Honey"],
        "instructions": ["Mix oats, chia seeds, and almond milk in a jar.", "Refrigerate overnight (at least 8 hours).", "In the morning, layer the oat mixture with Greek yogurt.", "Top with fresh berries and a drizzle of honey.", "Serve chilled."],
        "image_emoji": "🥣",
        "prep_time": "5 min (+8h soak)",
        "difficulty": "Easy",
        "tags": ["vegetarian", "probiotic", "slow-release"],
    },
    {
        "id": 5,
        "title": "Spicy Black Bean Tacos",
        "category": "Plant-Based",
        "health_goals": ["gut_health", "weight_loss", "anti_inflammatory"],
        "macros": {"calories": 420, "protein": 18, "carbs": 58, "fat": 13, "fiber": 16},
        "description": (
            "Corn tortillas filled with smoky spiced black beans, shredded purple cabbage, "
            "pickled jalapeño, corn salsa, fresh cilantro, and a chipotle cashew cream. "
            "High fiber, vegan, and incredibly satisfying."
        ),
        "ingredients": ["1 can Black beans", "3 Corn tortillas", "1/2 cup Purple cabbage, shredded", "1/4 cup Corn salsa", "1 tbsp Chipotle cashew cream", "Fresh cilantro"],
        "instructions": ["Warm black beans in a pan with cumin and smoked paprika.", "Lightly toast corn tortillas on a skillet.", "Assemble tacos with beans, cabbage, and salsa.", "Drizzle with chipotle cashew cream.", "Garnish with fresh cilantro and lime."],
        "image_emoji": "🌮",
        "prep_time": "20 min",
        "difficulty": "Easy",
        "tags": ["vegan", "high-fiber", "dairy-free"],
    },
    {
        "id": 6,
        "title": "Zucchini Noodles with Pesto & Shrimp",
        "category": "Low Carb",
        "health_goals": ["weight_loss", "anti_inflammatory", "heart_health"],
        "macros": {"calories": 340, "protein": 28, "carbs": 14, "fat": 19, "fiber": 4},
        "description": (
            "Spiralized zucchini tossed in housemade basil-walnut pesto with pan-seared garlic "
            "shrimp, sun-dried tomatoes, and a squeeze of lemon. Light, low-calorie, and nutrient-dense."
        ),
        "ingredients": ["2 medium Zucchini, spiralized", "6 oz Medium shrimp, peeled", "2 tbsp Basil pesto", "2 cloves Garlic, minced", "1/4 cup Sun-dried tomatoes", "Lemon wedges"],
        "instructions": ["Spiralize zucchini and set aside.", "Sauté garlic in olive oil, then add shrimp and cook until pink.", "Add zucchini noodles and sun-dried tomatoes to the pan.", "Toss with pesto until just warmed through (do not overcook zucchini).", "Serve with a squeeze of fresh lemon."],
        "image_emoji": "🍝",
        "prep_time": "20 min",
        "difficulty": "Medium",
        "tags": ["low-carb", "keto-friendly", "gluten-free"],
    },
    {
        "id": 7,
        "title": "Teriyaki Chicken Rice Bowl",
        "category": "High Protein",
        "health_goals": ["muscle_gain", "energy_boost"],
        "macros": {"calories": 590, "protein": 48, "carbs": 58, "fat": 14, "fiber": 5},
        "description": (
            "Lean chicken breast glazed in a homemade low-sugar teriyaki sauce served over "
            "brown rice with steamed snap peas, shredded carrots, sesame seeds, and scallions. "
            "A meal-prep staple for muscle recovery."
        ),
        "ingredients": ["1 (6 oz) Chicken breast", "1/2 cup Cooked brown rice", "1/2 cup Snap peas", "1/4 cup Shredded carrots", "2 tbsp Low-sugar teriyaki sauce", "Sesame seeds"],
        "instructions": ["Dice chicken and stir-fry in a pan until browned.", "Pour in teriyaki sauce and simmer until it thickens and coats the chicken.", "Steam snap peas and carrots lightly.", "Serve chicken and vegetables over a bed of brown rice.", "Garnish with sesame seeds and scallions."],
        "image_emoji": "🍱",
        "prep_time": "30 min",
        "difficulty": "Medium",
        "tags": ["high-protein", "meal-prep", "dairy-free"],
    },
    {
        "id": 8,
        "title": "Golden Turmeric Lentil Soup",
        "category": "Balanced",
        "health_goals": ["anti_inflammatory", "gut_health", "heart_health"],
        "macros": {"calories": 360, "protein": 20, "carbs": 54, "fat": 7, "fiber": 18},
        "description": (
            "Red lentils simmered with coconut milk, turmeric, ginger, cumin, and leafy spinach. "
            "Topped with a tadka of mustard seeds and curry leaves. "
            "An anti-inflammatory powerhouse loaded with plant protein and prebiotics."
        ),
        "ingredients": ["1/2 cup Red lentils", "1/4 cup Coconut milk", "2 cups Vegetable broth", "1 tsp Turmeric & grated ginger", "1 cup Fresh spinach", "Curry leaves & mustard seeds"],
        "instructions": ["Rinse lentils thoroughly.", "In a pot, combine lentils, broth, turmeric, and ginger. Simmer for 20 mins.", "Stir in coconut milk and spinach until wilted.", "In a separate small pan, heat oil and pop mustard seeds and curry leaves (tadka).", "Pour tadka over the soup and serve hot."],
        "image_emoji": "🍲",
        "prep_time": "35 min",
        "difficulty": "Easy",
        "tags": ["vegan", "anti-inflammatory", "high-fiber"],
    },
]

# ─── Knowledge Base: 5 Mock Nutritionists ────────────────────────────────────
NUTRITIONISTS = [
    {
        "id": 1,
        "name": "Dr. Priya Sharma",
        "title": "Clinical Nutritionist & Dietitian",
        "specialization": "Sports Nutrition & Weight Management",
        "experience": "12 years",
        "linkedin": "https://linkedin.com/in/priya-sharma-nutritionist",
        "avatar_initials": "PS",
        "bio": "PhD in Nutritional Sciences from Stanford. Works with elite athletes and helps clients achieve sustainable weight goals through evidence-based protocols.",
        "rating": 4.9,
        "color": "#6C63FF",
    },
    {
        "id": 2,
        "name": "Marcus Thompson, RD",
        "title": "Registered Dietitian",
        "specialization": "Gut Health & Microbiome",
        "experience": "8 years",
        "linkedin": "https://linkedin.com/in/marcus-thompson-rd",
        "avatar_initials": "MT",
        "bio": "Specializes in the gut-brain axis and therapeutic nutrition. Author of 'Feed Your Flora' — a practical guide to microbiome health.",
        "rating": 4.8,
        "color": "#00C896",
    },
    {
        "id": 3,
        "name": "Dr. Aisha Okonkwo",
        "title": "Functional Medicine Nutritionist",
        "specialization": "Anti-Inflammatory Diets",
        "experience": "15 years",
        "linkedin": "https://linkedin.com/in/aisha-okonkwo-functional-nutrition",
        "avatar_initials": "AO",
        "bio": "Pioneer in plant-forward therapeutic diets. Advises Fortune 500 wellness programs and has been featured in TIME Health and Healthline.",
        "rating": 5.0,
        "color": "#FF6B6B",
    },
    {
        "id": 4,
        "name": "James Kowalski, MS, CNS",
        "title": "Certified Nutrition Specialist",
        "specialization": "Metabolic Health & Keto Protocols",
        "experience": "10 years",
        "linkedin": "https://linkedin.com/in/james-kowalski-cns",
        "avatar_initials": "JK",
        "bio": "Expert in low-carb and ketogenic therapy for metabolic syndrome and Type 2 diabetes reversal. Partner at MetaboLab Nutrition Clinic.",
        "rating": 4.7,
        "color": "#F7A935",
    },
    {
        "id": 5,
        "name": "Sofia Martinez, RD, CSSD",
        "title": "Board-Certified Sports Dietitian",
        "specialization": "Performance Nutrition & Recovery",
        "experience": "9 years",
        "linkedin": "https://linkedin.com/in/sofia-martinez-sports-dietitian",
        "avatar_initials": "SM",
        "bio": "Works with Olympic and professional athletes on periodized nutrition plans. Passionate about making high-performance eating accessible to everyday people.",
        "rating": 4.9,
        "color": "#3B82F6",
    },
]

# ─── Daily Habit Schedule ────────────────────────────────────────────────────
DAILY_SCHEDULE = [
    {"time": "06:30", "activity": "Hydration Start", "description": "16oz warm water with lemon & a pinch of Himalayan salt", "icon": "💧", "type": "hydration"},
    {"time": "07:00", "activity": "Morning Nourishment", "description": "Balanced breakfast — prioritize protein + complex carbs", "icon": "🌅", "type": "meal"},
    {"time": "09:00", "activity": "Mindful Snack Window", "description": "Optional: handful of nuts or a piece of fruit if hungry", "icon": "🥜", "type": "snack"},
    {"time": "10:00", "activity": "Mid-Morning Hydration", "description": "8oz water or herbal tea — stay hydrated between meals", "icon": "🍵", "type": "hydration"},
    {"time": "12:00", "activity": "Mindful Lunch Break ⭐", "description": "60-min dedicated lunch — eat slowly, no screens, chew thoroughly", "icon": "🥗", "type": "meal", "highlight": True},
    {"time": "13:30", "activity": "Post-Lunch Walk", "description": "10–15 min light walk to aid digestion and boost energy", "icon": "🚶", "type": "movement"},
    {"time": "15:30", "activity": "Afternoon Fuel", "description": "Protein-rich snack to prevent energy crash — yogurt or boiled eggs", "icon": "⚡", "type": "snack"},
    {"time": "16:30", "activity": "Hydration Check", "description": "Track your daily water intake goal (aim for 2–3L total)", "icon": "💧", "type": "hydration"},
    {"time": "18:30", "activity": "Evening Meal", "description": "Light to moderate dinner — prioritize vegetables and lean protein", "icon": "🌙", "type": "meal"},
    {"time": "20:00", "activity": "Digestive Wind-Down", "description": "Chamomile tea or ginger infusion to aid digestion", "icon": "🫖", "type": "hydration"},
    {"time": "21:00", "activity": "No-Eat Window Begins", "description": "Allow 10–12hr overnight fast for cellular repair (autophagy)", "icon": "🌛", "type": "rest"},
]

# ─── Health Goal Labels ───────────────────────────────────────────────────────
HEALTH_GOALS = {
    "weight_loss": "Weight Loss",
    "muscle_gain": "Muscle Gain",
    "energy_boost": "Energy Boost",
    "gut_health": "Gut Health",
    "heart_health": "Heart Health",
    "anti_inflammatory": "Anti-Inflammatory",
}

CATEGORIES = ["High Protein", "Plant-Based", "Low Carb", "Balanced"]
