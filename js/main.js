//Meals Data
var meals = [
    {
        name: "Shrimp Scampi",
        description: "Garlicky shrimp in white wine butter sauce",
        image: "https://www.themealdb.com/images/media/meals/usywpp1511189717.jpg",
        rating: 4.8,
        reviews: 356,
        difficulty: "Easy",
        cuisine: "Seafood",
        prepTime: 10,
        cookTime: 15,
        servings: 2,
        ingredients: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "1 lemon, juiced",
            "1/4 teaspoon red pepper flakes",
            "Fresh parsley, chopped",
            "Salt and black pepper to taste"
        ],
        instructions: [
            "Cook the linguine in salted boiling water until al dente, then drain.",
            "Heat the olive oil and 2 tablespoons of butter in a large pan over medium heat.",
            "Add the garlic and red pepper flakes and cook for 1 minute until fragrant.",
            "Add the shrimp and cook for 2 minutes on each side until pink.",
            "Pour in the white wine and lemon juice and simmer for 2 minutes.",
            "Stir in the remaining butter, toss with the pasta and top with parsley."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "36g",
            carbs: "54g",
            fat: "18g",
            fiber: "3g",
            sodium: "620mg"
        },
        tips: [
            "Don't overcook the shrimp or they will turn rubbery",
            "Use a dry white wine such as Pinot Grigio",
            "Save a cup of pasta water to loosen the sauce",
            "Add the parsley at the very end to keep it fresh"
        ]
    },
    {
        name: "Lasagna Bolognese",
        description: "Layered Italian pasta with rich meat sauce and béchamel",
        image: "https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg",
        rating: 4.9,
        reviews: 478,
        difficulty: "Intermediate",
        cuisine: "Italian",
        prepTime: 60,
        cookTime: 45,
        servings: 6,
        ingredients: [
            "12 lasagna sheets",
            "500g minced beef",
            "1 onion, finely chopped",
            "2 carrots, finely chopped",
            "3 cloves garlic, minced",
            "800g crushed tomatoes",
            "4 cups béchamel sauce",
            "200g mozzarella, grated",
            "50g parmesan, grated",
            "Salt, pepper and dried oregano"
        ],
        instructions: [
            "Cook the onion, carrots and garlic in olive oil until soft.",
            "Add the minced beef and cook until browned.",
            "Stir in the crushed tomatoes and oregano, then simmer for 30 minutes.",
            "Spread a little sauce in a baking dish and add a layer of lasagna sheets.",
            "Repeat layers of meat sauce, béchamel and sheets, finishing with béchamel and cheese.",
            "Bake at 190°C for 45 minutes, then rest for 15 minutes before slicing."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "38g",
            carbs: "52g",
            fat: "34g",
            fiber: "4g",
            sodium: "890mg"
        },
        tips: [
            "Make bolognese sauce a day ahead for better flavor",
            "Don't skip the resting time after baking",
            "Use fresh pasta sheets for best texture",
            "Freeze leftovers in individual portions"
        ]
    },
    {
        name: "Chicken Shawarma",
        description: "Spiced marinated chicken wrapped with garlic sauce",
        image: "https://www.themealdb.com/images/media/meals/kcv6hj1598733479.jpg",
        rating: 4.7,
        reviews: 512,
        difficulty: "Easy",
        cuisine: "Middle Eastern",
        prepTime: 20,
        cookTime: 20,
        servings: 4,
        ingredients: [
            "700g boneless chicken thighs",
            "1/2 cup plain yogurt",
            "2 tablespoons lemon juice",
            "1 tablespoon shawarma spice mix",
            "4 cloves garlic, minced",
            "4 pita breads",
            "1/2 cup garlic sauce (toum)",
            "Pickles and sliced tomatoes"
        ],
        instructions: [
            "Mix the yogurt, lemon juice, garlic and spices in a bowl.",
            "Coat the chicken in the marinade and leave it for at least 15 minutes.",
            "Cook the chicken in a hot pan for 8 to 10 minutes on each side.",
            "Rest the chicken for 5 minutes, then slice it thinly.",
            "Spread garlic sauce on the pita, add chicken, pickles and tomatoes, and roll."
        ],
        nutrition: {
            calories: "590 kcal",
            protein: "42g",
            carbs: "48g",
            fat: "24g",
            fiber: "3g",
            sodium: "980mg"
        },
        tips: [
            "Marinate overnight for the most tender chicken",
            "Use thighs instead of breasts so the meat stays juicy",
            "Toast the wraps in a pan for a crispy finish",
            "Add french fries inside for the street-style version"
        ]
    },
    {
        name: "Koshari",
        description: "Egypt's favourite rice, lentils and pasta with spicy tomato sauce",
        image: "https://www.themealdb.com/images/media/meals/4er7mj1598733193.jpg",
        rating: 4.9,
        reviews: 624,
        difficulty: "Intermediate",
        cuisine: "Egyptian",
        prepTime: 50,
        cookTime: 40,
        servings: 6,
        ingredients: [
            "1 cup brown lentils",
            "1 cup Egyptian rice",
            "1 cup small macaroni",
            "1 can chickpeas, drained",
            "3 onions, thinly sliced",
            "2 cups tomato sauce",
            "4 cloves garlic, minced",
            "3 tablespoons vinegar",
            "1 teaspoon cumin and chili flakes",
            "Vegetable oil for frying"
        ],
        instructions: [
            "Fry the sliced onions in oil until dark golden and crispy, then set aside.",
            "Boil the lentils until almost tender, then cook them with the rice in the onion oil.",
            "Boil the macaroni in salted water and drain.",
            "Cook the garlic in a little oil, add the tomato sauce, vinegar, cumin and chili, and simmer.",
            "Make the garlic-vinegar dressing (dakka) with garlic, vinegar and cumin.",
            "Layer rice and lentils, macaroni and chickpeas, then top with sauce, dakka and onions."
        ],
        nutrition: {
            calories: "610 kcal",
            protein: "21g",
            carbs: "102g",
            fat: "14g",
            fiber: "13g",
            sodium: "740mg"
        },
        tips: [
            "Fry the onions in small batches so they get crispy",
            "Use the onion frying oil to cook the rice for extra flavor",
            "Prepare the sauce and dakka while the rice cooks",
            "Serve hot with extra chili sauce on the side"
        ]
    },
    {
        name: "Beef Tacos",
        description: "Crispy tortillas filled with seasoned beef and fresh toppings",
        image: "https://www.themealdb.com/images/media/meals/ypxvwv1505333929.jpg",
        rating: 4.6,
        reviews: 289,
        difficulty: "Easy",
        cuisine: "Mexican",
        prepTime: 15,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "500g minced beef",
            "8 taco shells",
            "1 onion, diced",
            "2 tablespoons taco seasoning",
            "1 cup shredded lettuce",
            "2 tomatoes, diced",
            "1 cup cheddar, grated",
            "1/2 cup sour cream"
        ],
        instructions: [
            "Cook the onion in a pan until soft.",
            "Add the beef and cook until browned, breaking it up as it cooks.",
            "Stir in the taco seasoning and a splash of water and simmer for 5 minutes.",
            "Warm the taco shells in the oven for 3 minutes.",
            "Fill each shell with beef, lettuce, tomatoes, cheese and sour cream."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "28g",
            carbs: "30g",
            fat: "27g",
            fiber: "4g",
            sodium: "710mg"
        },
        tips: [
            "Drain extra fat from the beef before adding seasoning",
            "Warm the shells so they don't crack when filled",
            "Add a squeeze of lime for brightness",
            "Set up a toppings bar so everyone builds their own"
        ]
    },
    {
        name: "Chicken Tikka Masala",
        description: "Tender chicken in a creamy, spiced tomato curry",
        image: "https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg",
        rating: 4.8,
        reviews: 401,
        difficulty: "Intermediate",
        cuisine: "Indian",
        prepTime: 30,
        cookTime: 35,
        servings: 4,
        ingredients: [
            "700g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala spice",
            "1 onion, chopped",
            "3 cloves garlic and 1 tablespoon ginger, minced",
            "400g crushed tomatoes",
            "1 cup heavy cream",
            "2 tablespoons butter",
            "Fresh coriander and basmati rice to serve"
        ],
        instructions: [
            "Marinate the chicken in yogurt and half of the spices for 20 minutes.",
            "Sear the chicken in a hot pan until charred, then set aside.",
            "Melt the butter and cook the onion, garlic and ginger until soft.",
            "Add the remaining spices and crushed tomatoes and simmer for 10 minutes.",
            "Stir in the cream and chicken and simmer for 10 more minutes.",
            "Garnish with coriander and serve with basmati rice."
        ],
        nutrition: {
            calories: "620 kcal",
            protein: "44g",
            carbs: "18g",
            fat: "40g",
            fiber: "3g",
            sodium: "760mg"
        },
        tips: [
            "Char the chicken well for a smoky tandoori flavor",
            "Use full-fat yogurt so the marinade doesn't split",
            "Let the sauce simmer slowly to deepen the flavor",
            "Serve with warm naan to scoop up the sauce"
        ]
    },
    {
        name: "Classic Margherita Pizza",
        description: "Thin crust pizza with tomato, mozzarella and fresh basil",
        image: "https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg",
        rating: 4.7,
        reviews: 337,
        difficulty: "Intermediate",
        cuisine: "Italian",
        prepTime: 90,
        cookTime: 12,
        servings: 2,
        ingredients: [
            "300g pizza flour",
            "7g dry yeast",
            "200ml warm water",
            "1 teaspoon salt and 1 teaspoon sugar",
            "1/2 cup tomato sauce",
            "200g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil"
        ],
        instructions: [
            "Mix the yeast, sugar and warm water and leave for 10 minutes.",
            "Add the flour, salt and olive oil and knead for 10 minutes.",
            "Cover the dough and let it rise for 1 hour until doubled.",
            "Stretch the dough into a thin round and spread the tomato sauce on top.",
            "Add torn mozzarella and bake at 250°C for 10 to 12 minutes.",
            "Top with fresh basil and a drizzle of olive oil."
        ],
        nutrition: {
            calories: "720 kcal",
            protein: "30g",
            carbs: "88g",
            fat: "26g",
            fiber: "5g",
            sodium: "1050mg"
        },
        tips: [
            "Preheat the oven for at least 30 minutes",
            "Pat the mozzarella dry so the pizza doesn't get soggy",
            "Add the basil after baking so it stays green",
            "Let the dough rest overnight in the fridge for more flavor"
        ]
    },
    {
        name: "Grilled Salmon Bowl",
        description: "Grilled salmon with rice, avocado and sesame dressing",
        image: "https://www.themealdb.com/images/media/meals/xxyupu1468262513.jpg",
        rating: 4.8,
        reviews: 265,
        difficulty: "Easy",
        cuisine: "Healthy",
        prepTime: 15,
        cookTime: 12,
        servings: 2,
        ingredients: [
            "2 salmon fillets",
            "1 cup cooked rice",
            "1 avocado, sliced",
            "1 cucumber, sliced",
            "1 carrot, shredded",
            "2 tablespoons soy sauce",
            "1 tablespoon honey",
            "1 teaspoon sesame oil and sesame seeds"
        ],
        instructions: [
            "Mix the soy sauce, honey and sesame oil to make the dressing.",
            "Brush the salmon with half of the dressing.",
            "Grill the salmon for 5 to 6 minutes on each side.",
            "Divide the rice between two bowls and add the vegetables.",
            "Place the salmon on top, drizzle the remaining dressing and add sesame seeds."
        ],
        nutrition: {
            calories: "560 kcal",
            protein: "38g",
            carbs: "46g",
            fat: "24g",
            fiber: "8g",
            sodium: "690mg"
        },
        tips: [
            "Pat the salmon dry for a better sear",
            "Don't move the fish while it grills",
            "Use sushi rice for a stickier, authentic bowl",
            "Add pickled ginger for extra freshness"
        ]
    }
];

//Nutrition labels and icons
var nutritionInfo = [
    { key: "calories", label: "Calories", icon: "fa-fire", colorClass: "bg-calories" },
    { key: "protein", label: "Protein", icon: "fa-dumbbell", colorClass: "bg-protein" },
    { key: "carbs", label: "Carbohydrates", icon: "fa-wheat-awn", colorClass: "bg-carbs" },
    { key: "fat", label: "Fat", icon: "fa-droplet", colorClass: "bg-fat" },
    { key: "fiber", label: "Fiber", icon: "fa-seedling", colorClass: "bg-fiber" },
    { key: "sodium", label: "Sodium", icon: "fa-cube", colorClass: "bg-sodium" }
];

var currentIndex = -1;

//Functions

function getRandomIndex() {
    var randomIndex = Math.floor(Math.random() * meals.length);
    while (randomIndex === currentIndex) {
        randomIndex = Math.floor(Math.random() * meals.length);
    }
    return randomIndex;
}

function displayIngredients(ingredients) {
    var cartona = "";
    for (var i = 0; i < ingredients.length; i++) {
        cartona += `<li><span class="step-number">${i + 1}</span>${ingredients[i]}</li>`;
    }
    document.getElementById("ingredientsList").innerHTML = cartona;
}

function displayInstructions(instructions) {
    var cartona = "";
    for (var i = 0; i < instructions.length; i++) {
        cartona += `<li><span class="step-number">${i + 1}</span>${instructions[i]}</li>`;
    }
    document.getElementById("instructionsList").innerHTML = cartona;
}

function displayNutrition(nutrition) {
    var cartona = "";
    for (var i = 0; i < nutritionInfo.length; i++) {
        var item = nutritionInfo[i];
        cartona += `
            <div class="col-md-6">
                <div class="nutrition-item">
                    <div class="nutrition-icon ${item.colorClass}"><i class="fa-solid ${item.icon}"></i></div>
                    <span class="nutrition-label">${item.label}</span>
                    <span class="nutrition-value">${nutrition[item.key]}</span>
                </div>
            </div>`;
    }
    document.getElementById("nutritionGrid").innerHTML = cartona;
}

function displayTips(tips) {
    var cartona = "";
    for (var i = 0; i < tips.length; i++) {
        cartona += `<div class="tip-item"><i class="fa-solid fa-circle-check"></i>${tips[i]}</div>`;
    }
    document.getElementById("tipsList").innerHTML = cartona;
}

function displayMeal(meal) {
    document.getElementById("mealImage").src = meal.image;
    document.getElementById("mealImage").alt = meal.name;
    document.getElementById("mealRating").innerHTML = meal.rating;
    document.getElementById("mealReviews").innerHTML = `(${meal.reviews} reviews)`;
    document.getElementById("mealPrep").innerHTML = `${meal.prepTime} min`;
    document.getElementById("mealCook").innerHTML = `${meal.cookTime} min`;
    document.getElementById("mealServings").innerHTML = `${meal.servings} people`;
    document.getElementById("mealDifficulty").innerHTML = meal.difficulty;
    document.getElementById("mealCuisine").innerHTML = meal.cuisine;
    document.getElementById("mealName").innerHTML = meal.name;
    document.getElementById("mealDescription").innerHTML = meal.description;

    // Warning for meals over 45mins
    if (meal.prepTime > 45) {
        document.getElementById("prepWarning").classList.remove("d-none");
    } else {
        document.getElementById("prepWarning").classList.add("d-none");
    }

    displayIngredients(meal.ingredients);
    displayInstructions(meal.instructions);
    displayNutrition(meal.nutrition);
    displayTips(meal.tips);
}

function showRandomMeal() {
    currentIndex = getRandomIndex();
    displayMeal(meals[currentIndex]);
}

//Events
document.getElementById("randomBtn").addEventListener("click", showRandomMeal);

//Randomized on load
showRandomMeal();