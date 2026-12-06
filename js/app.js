// All the recipes. Each recipe is an object.
var recipes = [
  {
    name: "Beef Tacos", photo: "images/beef-tacos.jpg", level: "Easy", type: "Mexican",
    rating: 4.6, reviews: 278,
    description: "Flavorful tacos with seasoned ground beef and fresh toppings.",
    prep: "15 min", cook: "20 min", servings: "4 people",
    ingredients: ["500g ground beef", "8 taco shells", "1 onion, diced", "2 tablespoons taco seasoning", "Shredded lettuce", "Diced tomatoes", "Shredded cheddar cheese", "Sour cream", "Salsa"],
    steps: ["Cook the onion in a pan for 3 minutes until soft.", "Add the beef and brown it, breaking it up with a spoon.", "Stir in the taco seasoning and 3 tablespoons of water. Simmer for 5 minutes.", "Warm the taco shells in the oven for 3 minutes.", "Fill each shell with beef, then add lettuce, tomatoes and cheese.", "Serve with sour cream and salsa."],
    calories: "420 kcal", protein: "24 g", carbs: "30 g", fat: "22 g", fiber: "3 g",
    tip: "Drain the fat after browning the beef so the shells stay crisp."
  },
  {
    name: "Creamy Spaghetti Carbonara", photo: "images/creamy-spaghetti-carbonara.jpg", level: "Medium", type: "Italian",
    rating: 4.8, reviews: 412,
    description: "Creamy Roman pasta made with eggs, cheese and crispy pork.",
    prep: "10 min", cook: "15 min", servings: "2 people",
    ingredients: ["200g spaghetti", "100g guanciale or bacon, diced", "2 whole eggs", "2 egg yolks", "50g grated pecorino or parmesan", "Black pepper", "Salt for the pasta water"],
    steps: ["Boil the spaghetti in salted water until al dente.", "Fry the guanciale in a pan until crisp. Turn off the heat.", "Whisk the eggs, yolks, cheese and plenty of pepper in a bowl.", "Keep a cup of pasta water, then drain the pasta.", "Toss the pasta in the pan with the guanciale.", "Pour in the egg mix and a splash of pasta water. Stir fast until creamy."],
    calories: "640 kcal", protein: "28 g", carbs: "70 g", fat: "26 g", fiber: "3 g",
    tip: "Take the pan off the heat before adding the eggs, or they will scramble."
  },
  {
    name: "Margherita Pizza", photo: "images/margherita-pizza.jpg", level: "Medium", type: "Italian",
    rating: 4.7, reviews: 356,
    description: "Classic pizza with tomato sauce, mozzarella and fresh basil.",
    prep: "30 min", cook: "12 min", servings: "2 people",
    ingredients: ["300g pizza dough", "150g tomato passata", "125g fresh mozzarella", "Fresh basil leaves", "1 tablespoon olive oil", "Pinch of salt"],
    steps: ["Heat the oven to its highest setting, with a tray inside.", "Stretch the dough into a round on a floured surface.", "Spread the passata over the dough, leaving a border.", "Tear the mozzarella and scatter it on top.", "Bake for 10 to 12 minutes until the crust is golden.", "Top with basil and a drizzle of olive oil."],
    calories: "710 kcal", protein: "30 g", carbs: "88 g", fat: "26 g", fiber: "4 g",
    tip: "Pat the mozzarella dry with a paper towel so the pizza does not get soggy."
  },
  {
    name: "Honey Garlic Salmon", photo: "images/honey-garlic-salmon.jpg", level: "Easy", type: "Seafood",
    rating: 4.6, reviews: 224,
    description: "Pan seared salmon glazed with honey and garlic, served with vegetables.",
    prep: "10 min", cook: "15 min", servings: "2 people",
    ingredients: ["2 salmon fillets", "3 tablespoons honey", "3 cloves garlic, minced", "2 tablespoons soy sauce", "1 tablespoon olive oil", "1 lemon", "Steamed vegetables to serve"],
    steps: ["Mix the honey, garlic, soy sauce and a squeeze of lemon in a bowl.", "Heat the oil in a pan over medium-high heat.", "Cook the salmon skin side up for 4 minutes until golden.", "Flip it and pour the sauce over the fish.", "Cook for 3 more minutes, spooning the sauce on top until it thickens.", "Serve with the vegetables and extra sauce."],
    calories: "430 kcal", protein: "34 g", carbs: "24 g", fat: "21 g", fiber: "1 g",
    tip: "Salmon is done when it flakes easily with a fork. Do not cook it longer."
  },
  {
    name: "Chicken Stir-Fry", photo: "images/chicken-stir-fry.jpg", level: "Easy", type: "Asian",
    rating: 4.4, reviews: 143,
    description: "A quick pan of chicken and crunchy vegetables in a savory sauce.",
    prep: "15 min", cook: "10 min", servings: "3 people",
    ingredients: ["400g chicken breast, sliced thin", "2 carrots, sliced thin", "1 broccoli head, in small pieces", "1 red pepper, sliced", "2 cloves garlic, minced", "3 tablespoons soy sauce", "1 tablespoon sesame oil", "1 teaspoon grated ginger"],
    steps: ["Heat the oil in a large pan over high heat.", "Cook the chicken for 5 minutes until golden, then set it aside.", "Add the garlic and ginger and stir for 30 seconds.", "Add the carrots and broccoli. Cook for 3 minutes, then add the pepper.", "Return the chicken to the pan and pour in the soy sauce.", "Toss for 1 minute and serve hot, on its own or with rice."],
    calories: "290 kcal", protein: "30 g", carbs: "18 g", fat: "11 g", fiber: "5 g",
    tip: "Keep the heat high and the pieces small so the vegetables stay crunchy."
  },
  {
    name: "Caesar Salad", photo: "images/caesar-salad.jpg", level: "Easy", type: "Salad",
    rating: 4.5, reviews: 189,
    description: "Crisp romaine with parmesan, croutons and a creamy dressing.",
    prep: "15 min", cook: "5 min", servings: "2 people",
    ingredients: ["1 large romaine lettuce", "50g parmesan, shaved", "2 slices of bread, cubed", "2 tablespoons olive oil", "4 tablespoons Caesar dressing", "1 lemon", "Black pepper"],
    steps: ["Toss the bread cubes with the oil and toast them in a pan until crunchy.", "Wash and dry the lettuce, then tear it into pieces.", "Put the lettuce in a large bowl and add the dressing.", "Toss until every leaf is coated.", "Top with the croutons and parmesan.", "Add a squeeze of lemon and some pepper."],
    calories: "320 kcal", protein: "11 g", carbs: "18 g", fat: "23 g", fiber: "3 g",
    tip: "Dry the lettuce well. Wet leaves make the dressing slide off."
  },
  {
    name: "Classic Beef Burger", photo: "images/classic-beef-burger.jpg", level: "Easy", type: "American",
    rating: 4.7, reviews: 301,
    description: "A juicy beef patty with melted cheese, lettuce and tomato.",
    prep: "15 min", cook: "10 min", servings: "4 people",
    ingredients: ["600g ground beef", "4 burger buns", "4 slices of cheese", "Lettuce leaves", "1 tomato, sliced", "1 onion, sliced", "Ketchup and mustard", "Salt and pepper"],
    steps: ["Divide the beef into 4 balls and press each into a patty.", "Season both sides with salt and pepper.", "Cook the patties in a hot pan for 4 minutes on one side.", "Flip them, add the cheese and cook for 3 more minutes.", "Toast the buns in the same pan.", "Build the burgers with lettuce, tomato, onion and sauces."],
    calories: "620 kcal", protein: "38 g", carbs: "36 g", fat: "34 g", fiber: "2 g",
    tip: "Press a small dip in the middle of each patty so it stays flat when cooking."
  },
  {
    name: "Chicken Tikka Masala", photo: "images/chicken-tikka-masala.jpg", level: "Medium", type: "Indian",
    rating: 4.8, reviews: 520,
    description: "Tender chicken in a creamy, spiced tomato sauce, served with rice.",
    prep: "20 min", cook: "30 min", servings: "4 people",
    ingredients: ["600g chicken thighs, in cubes", "150g plain yogurt", "2 tablespoons tikka masala spice mix", "1 onion, diced", "3 cloves garlic", "400g crushed tomatoes", "100ml cream", "Cooked rice to serve"],
    steps: ["Mix the chicken with the yogurt and half the spices. Leave it for 30 minutes.", "Fry the chicken in a pan until browned, then set it aside.", "Cook the onion and garlic in the same pan for 5 minutes.", "Add the rest of the spices and the tomatoes. Simmer for 10 minutes.", "Return the chicken and stir in the cream.", "Cook for 5 more minutes and serve with rice."],
    calories: "540 kcal", protein: "36 g", carbs: "42 g", fat: "24 g", fiber: "4 g",
    tip: "The longer the chicken sits in the yogurt, the softer it gets."
  },
  {
    name: "Thai Green Curry", photo: "images/thai-green-curry.jpg", level: "Medium", type: "Thai",
    rating: 4.6, reviews: 267,
    description: "A fragrant coconut curry with vegetables and green curry paste.",
    prep: "15 min", cook: "20 min", servings: "3 people",
    ingredients: ["2 tablespoons green curry paste", "400ml coconut milk", "300g chicken or tofu, sliced", "1 zucchini, sliced", "1 red pepper, sliced", "A handful of Thai basil", "1 tablespoon fish sauce", "Cooked jasmine rice"],
    steps: ["Fry the curry paste in a pot for 1 minute.", "Pour in half of the coconut milk and stir until it bubbles.", "Add the chicken or tofu and cook for 5 minutes.", "Add the rest of the coconut milk and the vegetables.", "Simmer for 8 minutes, then stir in the fish sauce.", "Top with basil and serve with rice."],
    calories: "480 kcal", protein: "26 g", carbs: "22 g", fat: "32 g", fiber: "4 g",
    tip: "Do not let the coconut milk boil hard. It can split."
  }
];


var recipeSection = document.getElementById("recipe-display-section");
var recipeImage = document.getElementById("recipe-image");
var ingredientsList = document.getElementById("ingredients-list");
var instructionsList = document.getElementById("instructions-list");
var tipsList = document.getElementById("tips-list");
var timeWarning = document.getElementById("time-warning");
var tabButtons = document.getElementsByClassName("tab-button");
var tabContents = document.getElementsByClassName("tab-content");
var tabNames = ["ingredients", "instructions", "nutrition", "tips"];

var current = 0;


function randomRecipe() {
  current = Math.floor(Math.random() * recipes.length);
  displayRecipe();
}


function displayRecipe() {
  var r = recipes[current];

  document.getElementById("recipe-name").innerHTML = r.name;
  document.getElementById("recipe-description").innerHTML = r.description;
  document.getElementById("rating-average").innerHTML = r.rating;
  document.getElementById("rating-quantity").innerHTML = `(${r.reviews} reviews)`;
  document.getElementById("prep-time-display").innerHTML = r.prep;
  document.getElementById("cook-time-display").innerHTML = r.cook;
  document.getElementById("servings-display").innerHTML = r.servings;
  document.getElementById("difficulty-badge").innerHTML = r.level;
  document.getElementById("category-badge").innerHTML = r.type;
  document.getElementById("calories-value").innerHTML = r.calories;
  document.getElementById("protein-value").innerHTML = r.protein;
  document.getElementById("carbs-value").innerHTML = r.carbs;
  document.getElementById("fat-value").innerHTML = r.fat;
  document.getElementById("fiber-value").innerHTML = r.fiber;
  recipeImage.src = r.photo;
  recipeImage.alt = r.name;


  var cartona = "";
  var i = 0;
  while (i < r.ingredients.length) {
    cartona += `
      <li class="list-group-item bg-transparent d-flex align-items-start gap-3">
        <span class="num badge rounded-circle d-flex align-items-center justify-content-center">${i + 1}</span>
        <span>${r.ingredients[i]}</span>
      </li>
    `;
    i++;
  }
  ingredientsList.innerHTML = cartona;

  
  cartona = "";
  i = 0;
  while (i < r.steps.length) {
    cartona += `
      <div class="d-flex align-items-start gap-3 mb-3">
        <span class="num-big badge rounded-4 fs-5 d-flex align-items-center justify-content-center flex-shrink-0">${i + 1}</span>
        <p class="pt-2 mb-0">${r.steps[i]}</p>
      </div>
    `;
    i++;
  }
  instructionsList.innerHTML = cartona;

  
  tipsList.innerHTML = `
    <div class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning">
      <i class="fa-solid fa-check-circle text-warning fs-4 me-3"></i>
      <p class="mb-0">${r.tip}</p>
    </div>
  `;

  // warning if prep + cook is more than 45 minutes
  if (parseInt(r.prep) + parseInt(r.cook) > 45) {
    timeWarning.classList.remove("d-none");
  } else {
    timeWarning.classList.add("d-none");
  }

  recipeSection.classList.remove("d-none");
}


function showTab(index) {
  var i = 0;
  while (i < tabNames.length) {
    if (i == index) {
      tabButtons[i].classList.add("active");
      tabContents[i].classList.remove("d-none");
    } else {
      tabButtons[i].classList.remove("active");
      tabContents[i].classList.add("d-none");
    }
    i++;
  }
}

randomRecipe();
