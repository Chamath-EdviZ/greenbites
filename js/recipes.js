document.addEventListener('DOMContentLoaded', () => {

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    const recipes = {
    avocado_toast: {
        title: "Avocado Toast with Egg",
        image: "/image/licensed-image (1).jpeg",
        category: "breakfast",
        desc: "A simple and protein-rich breakfast with healthy fats.",
        ingredients: ["1 slice whole-grain toast", "1/2 avocado, mashed", "1 large egg", "Pinch of salt and pepper"],
        steps: ["Toast the bread slice to your desired crispness.", "Spread the mashed avocado evenly on the toast.", "Cook the egg (fried or poached) and place it on top.", "Season with salt and pepper and serve immediately."],
        nutrition: { Calories: "250", Protein: "10g", Carbs: "25g", Fat: "15g" }
    },
    yogurt_parfait: {
        title: "Greek Yogurt Parfait",
        image: "/image/licensed-image (2).jpeg",
        category: "snack",
        desc: "Layered with yogurt, fresh berries, and crunchy granola.",
        ingredients: ["1 cup Greek yogurt", "1/2 cup mixed berries", "1/4 cup granola"],
        steps: ["In a glass, create a layer of Greek yogurt.", "Add a layer of mixed berries, followed by a layer of granola.", "Repeat the layers until the glass is full.", "Serve immediately for best texture."],
        nutrition: { Calories: "300", Protein: "20g", Carbs: "35g", Fat: "10g" }
    },
    kurakkan_porridge: {
        title: "Kurakkan Porridge",
        image: "/image/1587919938272.webp",
        category: "drink",
        desc: "A nutritious porridge rich in carbohydrates and calcium, often with milk or nuts for protein.",
        ingredients: ["1/2 cup Kurakkan (finger millet) flour", "2 cups water or milk", "Pinch of salt", "1 tbsp jaggery or sugar (optional)"],
        steps: ["Mix Kurakkan flour with a little water to form a paste.", "Bring the remaining water/milk to a boil.", "Slowly add the paste to the boiling liquid, stirring continuously to avoid lumps.", "Simmer for 5-7 minutes until thickened. Add sweetener if desired and serve warm."],
        nutrition: { Calories: "220", Protein: "6g", Carbs: "45g", Fat: "2g" }
    },
    oatmeal: {
        title: "Oatmeal with Almonds and Banana",
        image: "/image/licensed-image (3).jpeg",
        category: "snack",
        desc: "A fiber-filled breakfast for sustained energy, with protein from almonds.",
        ingredients: ["1/2 cup rolled oats", "1 cup water or milk", "1/2 banana, sliced", "1 tbsp sliced almonds", "Pinch of cinnamon"],
        steps: ["Combine oats and water/milk in a saucepan.", "Bring to a simmer and cook for 5 minutes, stirring occasionally until creamy.", "Remove from heat and top with sliced banana, almonds, and a sprinkle of cinnamon."],
        nutrition: { Calories: "350", Protein: "12g", Carbs: "60g", Fat: "9g" }
    },
    omelette: {
        title: "Spinach and Feta Omelette",
        image: "/image/licensed-image (4).jpeg",
        category: "breakfast",
        desc: "A delicious omelette packed with protein, calcium, and vitamins.",
        ingredients: ["2 large eggs", "1/4 cup crumbled feta cheese", "1 cup fresh spinach", "1 tsp olive oil", "Salt and pepper to taste"],
        steps: ["Whisk eggs in a bowl with salt and pepper.", "Heat olive oil in a non-stick skillet over medium heat. Add spinach and cook until wilted.", "Pour the eggs over the spinach. As eggs set, lift edges to let uncooked egg flow underneath.", "Sprinkle feta cheese over one half and fold the other half over. Cook for another minute and serve."],
        nutrition: { Calories: "280", Protein: "20g", Carbs: "3g", Fat: "22g" }
    },
    chicken_stirfry: {
        title: "Quick Chicken Stir-fry",
        image: "/image/images (1).jpeg",
        category: "lunch",
        desc: "A simple stir-fry with lean protein and a variety of colorful vegetables.",
        ingredients: ["200g chicken breast, sliced", "1 cup mixed vegetables (broccoli, bell peppers)", "2 tbsp soy sauce", "1 tbsp olive oil", "1 clove garlic, minced"],
        steps: ["Heat olive oil in a wok or large pan over high heat.", "Add garlic and stir-fry for 30 seconds, then add the chicken and cook until browned.", "Add the mixed vegetables and stir-fry for 3-5 minutes until tender-crisp.", "Stir in soy sauce, toss to combine, and serve immediately."],
        nutrition: { Calories: "400", Protein: "30g", Carbs: "15g", Fat: "20g" }
    },
    quinoa_salad: {
        title: "Quinoa Salad with Black Beans",
        image: "/image/licensed-image (13).jpeg",
        category: "lunch",
        desc: "A complete protein meal with black beans and fiber from quinoa.",
        ingredients: ["1 cup cooked quinoa", "1/2 cup black beans, rinsed", "1/2 cup corn kernels", "1/4 red onion, diced", "2 tbsp lime juice", "1 tbsp olive oil"],
        steps: ["In a large bowl, combine the cooked quinoa, black beans, corn, and red onion.", "In a small bowl, whisk together lime juice and olive oil.", "Pour the dressing over the salad and toss well to combine.", "Serve chilled or at room temperature."],
        nutrition: { Calories: "320", Protein: "14g", Carbs: "50g", Fat: "8g" }
    },
    salmon: {
        title: "Grilled Salmon with Asparagus",
        image: "/image/licensed-image (6).jpeg",
        category: "dinner",
        desc: "Rich in omega-3s, protein, and vitamins from grilled asparagus.",
        ingredients: ["1 salmon fillet (6 oz)", "1 bunch asparagus, trimmed", "1 tbsp olive oil", "1 lemon, cut into wedges", "Salt and pepper"],
        steps: ["Preheat grill to medium-high heat.", "Toss asparagus with olive oil, salt, and pepper.", "Season the salmon fillet with salt and pepper.", "Grill salmon for 4-6 minutes per side, and grill asparagus for 5-7 minutes until tender-crisp.", "Serve with fresh lemon wedges."],
        nutrition: { Calories: "450", Protein: "35g", Carbs: "10g", Fat: "30g" }
    },
    lentil_soup: {
        title: "Lentil and Vegetable Soup",
        image: "/image/licensed-image (7).jpeg",
        category: "dinner",
        desc: "A comforting and filling soup, packed with plant-based protein and nutrients.",
        ingredients: ["1 cup brown lentils", "4 cups vegetable broth", "1 onion, chopped", "2 carrots, diced", "2 celery stalks, diced", "1 tsp cumin"],
        steps: ["In a large pot, sauté the onion, carrots, and celery until softened.", "Add the lentils, vegetable broth, and cumin.", "Bring to a boil, then reduce heat and simmer for 25-30 minutes until lentils are tender.", "Season with salt and pepper to taste before serving."],
        nutrition: { Calories: "280", Protein: "15g", Carbs: "45g", Fat: "4g" }
    },
    saag_paneer: {
        title: "Saag Paneer",
        image: "/image/licensed-image.jpeg",
        category: "lunch",
        desc: "A creamy Indian dish with spinach and fresh cheese, offering high calcium and protein.",
        ingredients: ["200g paneer, cubed", "4 cups fresh spinach", "1 onion, finely chopped", "1 tsp ginger-garlic paste", "1/2 cup cream", "Spices (turmeric, garam masala)"],
        steps: ["Blanch the spinach, then blend to a smooth puree.", "In a pan, sauté the onion and ginger-garlic paste until golden.", "Add spices and the spinach puree. Cook for 5 minutes.", "Add the paneer cubes and cream, simmer for another 5 minutes, and serve hot."],
        nutrition: { Calories: "380", Protein: "18g", Carbs: "12g", Fat: "30g" }
    },
    kurakkan_thalapa: {
        title: "Kurakkan Thalapa",
        image: "/image/download.jpeg",
        category: "dinner",
        desc: "A traditional Sri Lankan dumpling made from finger millet, a great source of calcium and carbs.",
        ingredients: ["1 cup Kurakkan (finger millet) flour", "2 cups water", "Pinch of salt"],
        steps: ["Bring water and salt to a rolling boil in a heavy-bottomed pot.", "Reduce heat and add the Kurakkan flour all at once.", "Cook for 2-3 minutes without stirring, then mix vigorously with a wooden spoon until a thick dough forms.", "Shape into balls with wet hands and serve immediately with a curry."],
        nutrition: { Calories: "300", Protein: "8g", Carbs: "65g", Fat: "2g" }
    },
    kadhai_murghi: {
        title: "Kadhai Murghi",
        image: "/image/images.jpeg",
        category: "dinner",
        desc: "A flavorful Indian-style chicken stir-fry with a blend of spices and vegetables.",
        ingredients: ["250g chicken, cut into pieces", "1 large onion, sliced", "1 bell pepper, sliced", "2 tomatoes, chopped", "1 tbsp ginger-garlic paste", "Kadhai masala spices"],
        steps: ["Heat oil in a kadhai (wok) and sauté the ginger-garlic paste.", "Add chicken and cook until browned on all sides.", "Add onions and bell peppers, and cook until slightly soft.", "Add tomatoes and spices, cover and cook until chicken is tender and the gravy has thickened."],
        nutrition: { Calories: "420", Protein: "35g", Carbs: "15g", Fat: "25g" }
    },
    tofu_stirfry: {
        title: "Broccoli and Tofu Stir-fry",
        image: "/image/licensed-image (8).jpeg",
        category: "lunch",
        desc: "A plant-based dish with protein from tofu and a generous amount of vitamins from broccoli.",
        ingredients: ["200g firm tofu, pressed and cubed", "2 cups broccoli florets", "2 tbsp soy sauce", "1 tbsp sesame oil", "1 clove garlic, minced"],
        steps: ["Heat sesame oil in a pan and pan-fry the tofu cubes until golden and crisp.", "Remove tofu and set aside. In the same pan, stir-fry the garlic and broccoli for 3-4 minutes.", "Return the tofu to the pan, add soy sauce, and toss everything to combine.", "Serve hot with rice or noodles."],
        nutrition: { Calories: "350", Protein: "20g", Carbs: "18g", Fat: "22g" }
    },
    sweet_potato_curry: {
        title: "Chicken and Sweet Potato Curry",
        image: "/image/licensed-image (9).jpeg",
        category: "dinner",
        desc: "A comforting curry with lean protein and complex carbohydrates.",
        ingredients: ["200g chicken breast, cubed", "1 large sweet potato, peeled and cubed", "1 can (400ml) coconut milk", "2 tbsp red curry paste", "1 cup spinach"],
        steps: ["In a pot, bring coconut milk and red curry paste to a simmer.", "Add the chicken and sweet potato cubes. Cook for 15-20 minutes until chicken is cooked through and sweet potato is tender.", "Stir in the spinach until it wilts.", "Serve warm over rice."],
        nutrition: { Calories: "480", Protein: "30g", Carbs: "35g", Fat: "25g" }
    },
    lassi: {
        title: "Mango Lassi",
        image: "/image/licensed-image (14).jpeg",
        category: "drink",
        desc: "Refreshing Indian yogurt-based mango drink.",
        ingredients: ["1 cup ripe mango pulp", "1 cup plain yogurt", "1/2 cup milk", "2 tbsp sugar or honey (optional)"],
        steps: ["Combine mango pulp, yogurt, milk, and sweetener in a blender.", "Blend until the mixture is smooth and creamy.", "Pour into glasses and serve chilled."],
        nutrition: { Calories: "180", Protein: "5g", Carbs: "35g", Fat: "3g" }
    },
    moringa_drink: {
        title: "Moringa Drink",
        image: "/image/k7akvq-moringa-mint-smoothie.jpg",
        category: "drink",
        desc: "A superfood drink made from moringa, rich in vitamins and minerals.",
        ingredients: ["1 tsp moringa powder", "1 cup water", "1 tbsp lemon juice", "1 tsp honey or maple syrup"],
        steps: ["Dissolve the moringa powder in a small amount of warm water to prevent clumps.", "Add the rest of the cold water, lemon juice, and honey.", "Stir well until everything is combined.", "Serve over ice for a refreshing drink."],
        nutrition: { Calories: "30", Protein: "1g", Carbs: "7g", Fat: "0g" }
    },
    berry_smoothie: {
        title: "Berry Blast Smoothie",
        image: "/image/licensed-image (10).jpeg",
        category: "drink",
        desc: "A vibrant smoothie with berries, packed with antioxidants and vitamins.",
        ingredients: ["1 cup mixed berries (frozen)", "1/2 banana", "1/2 cup Greek yogurt", "1/2 cup almond milk"],
        steps: ["Place all ingredients into a blender.", "Blend on high speed until smooth and creamy.", "If the smoothie is too thick, add a little more almond milk.", "Pour into a glass and enjoy immediately."],
        nutrition: { Calories: "220", Protein: "12g", Carbs: "35g", Fat: "4g" }
    },
    egg_grapes: {
        title: "Hard-Boiled Egg and Grapes",
        image: "/image/licensed-image (11).jpeg",
        category: "snacks",
        desc: "A simple, protein-filled snack with a side of natural sweetness.",
        ingredients: ["1-2 large hard-boiled eggs", "1 cup of grapes"],
        steps: ["Peel the hard-boiled eggs.", "Wash the grapes.", "Serve together for a balanced and easy snack."],
        nutrition: { Calories: "180", Protein: "7g", Carbs: "20g", Fat: "8g" }
    },
    apple_almond: {
        title: "Apple Slices with Almond Butter",
        image: "/image/licensed-image (5).jpeg",
        category: "snacks",
        desc: "A classic snack pairing fiber from apples with protein from almond butter.",
        ingredients: ["1 medium apple, sliced", "2 tbsp almond butter"],
        steps: ["Wash and slice the apple into wedges, removing the core.", "Serve with almond butter for dipping."],
        nutrition: { Calories: "250", Protein: "7g", Carbs: "28g", Fat: "15g" }
    },
    chia_pudding: {
        title: "Chia Seed Pudding",
        image: "/image/licensed-image (12).jpeg",
        category: "snacks",
        desc: "A creamy, versatile snack that's rich in fiber, protein, and calcium.",
        ingredients: ["3 tbsp chia seeds", "1 cup milk of choice (almond, coconut, dairy)", "1 tsp sweetener (maple syrup, honey)", "Toppings: fresh fruit, nuts"],
        steps: ["In a jar or bowl, whisk together chia seeds, milk, and sweetener.", "Let it sit for 5 minutes, then whisk again to break up any clumps.", "Cover and refrigerate for at least 2 hours or overnight, until it has a pudding-like consistency.", "Serve chilled with your favorite toppings."],
        nutrition: { Calories: "210", Protein: "6g", Carbs: "20g", Fat: "12g" }
    }
};

    const recipesGrid = document.getElementById('recipes-grid');
    const modal = document.getElementById('recipe-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const searchBar = document.getElementById('search-bar');

    function displayRecipes(filter = 'all', searchTerm = '') {
        recipesGrid.innerHTML = '';
        let hasResults = false;
        Object.keys(recipes).forEach(key => {
            const recipe = recipes[key];
            const matchesCategory = (filter === 'all' || recipe.category === filter);
            const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());

            if (matchesCategory && matchesSearch) {
                hasResults = true;
                const card = document.createElement('div');
                card.className = 'recipe-card';
                card.innerHTML = `
                    <img src="${recipe.image}" alt="${recipe.title}">
                    <div class="recipe-card-content">
                        <span class="category-tag">${recipe.category}</span>
                        <h3>${recipe.title}</h3>
                        <p>${recipe.desc}</p>
                        <button class="btn btn-primary view-btn" data-id="${key}">View Recipe</button>
                    </div>
                `;
                recipesGrid.appendChild(card);
            }
        });
        if (!hasResults) {
            recipesGrid.innerHTML = `<p class="no-results">No recipes found. Try adjusting your search or filters.</p>`;
        }
    }

    function openModal(recipeId) {
        const recipe = recipes[recipeId];
        document.getElementById('modal-image').src = recipe.image;
        document.getElementById('modal-title').textContent = recipe.title;

        const ingredientsList = document.getElementById('modal-ingredients');
        ingredientsList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');

        const stepsList = document.getElementById('modal-steps');
        stepsList.innerHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');

        const nutritionTable = document.getElementById('modal-nutrition');
        nutritionTable.innerHTML = `
            <thead><tr><th>Nutrient</th><th>Amount</th></tr></thead>
            <tbody>
                ${Object.entries(recipe.nutrition).map(([key, value]) => `<tr><td><strong>${key}</strong></td><td>${value}</td></tr>`).join('')}
            </tbody>`;
        
        const saveBtn = document.getElementById('save-recipe-btn');
        saveBtn.onclick = () => saveRecipe(recipeId, recipe.title);

        modal.style.display = 'flex';
    }

    function saveRecipe(recipeId, recipeTitle) {
        let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || {};
        if (savedRecipes[recipeId]) {
            alert(`"${recipeTitle}" is already in your saved collection!`);
        } else {
            savedRecipes[recipeId] = recipeTitle;
            localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
            alert(`"${recipeTitle}" has been saved!`);
        }
    }

    function handleFilterAndSearch() {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.category;
        const searchTerm = searchBar.value;
        displayRecipes(activeFilter, searchTerm);
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            handleFilterAndSearch();
        });
    });

    searchBar.addEventListener('input', handleFilterAndSearch);

    recipesGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('view-btn')) {
            openModal(e.target.dataset.id);
        }
    });

    modalCloseBtn.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => (e.target === modal) && (modal.style.display = 'none'));

    displayRecipes(); 
});