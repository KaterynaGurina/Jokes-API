import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const port = process.env.PORT || 3000;
const masterKey = process.env.MASTER_KEY;
const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

// Error handling middleware
const errorHandler = (res, statusCode, message) => {
  res.status(statusCode).json({
    error: message,
    timestamp: new Date().toISOString(),
  });
};

// Input validation
const validateRestaurant = (
  name,
  address,
  neighborhood,
  cuisine,
  priceRange,
  rating,
) => {
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return "Restaurant name is required and must be a non-empty string";
  }
  if (!address || typeof address !== "string" || address.trim().length === 0) {
    return "Address is required and must be a non-empty string";
  }
  if (
    !neighborhood ||
    typeof neighborhood !== "string" ||
    neighborhood.trim().length === 0
  ) {
    return "Neighborhood is required and must be a non-empty string";
  }
  if (!cuisine || typeof cuisine !== "string" || cuisine.trim().length === 0) {
    return "Cuisine is required and must be a non-empty string";
  }
  if (!priceRange || !["$", "$$", "$$$", "$$$$"].includes(priceRange)) {
    return "Price range must be one of: $, $$, $$$, $$$$";
  }
  if (!rating || typeof rating !== "number" || rating < 0 || rating > 5) {
    return "Rating must be a number between 0 and 5";
  }
  return null;
};

// 1. GET a random restaurant
app.get("/random", (req, res) => {
  try {
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    res.status(200).json(restaurants[randomIndex]);
  } catch (error) {
    errorHandler(res, 500, "Failed to retrieve random restaurant");
  }
});

// 2. GET a specific restaurant by ID
app.get("/restaurants/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return errorHandler(res, 400, "Invalid ID format");
    }

    const restaurant = restaurants.find((r) => r.id === id);

    if (!restaurant) {
      return errorHandler(res, 404, `Restaurant with id ${id} not found`);
    }

    res.status(200).json(restaurant);
  } catch (error) {
    errorHandler(res, 500, "Failed to retrieve restaurant");
  }
});

// 3. GET restaurants by filtering (supports multiple filters)
app.get("/filter", (req, res) => {
  try {
    const { cuisine, neighborhood, priceRange, minRating } = req.query;

    // Start with all restaurants
    let filtered = [...restaurants];

    // Apply cuisine filter
    if (cuisine) {
      filtered = filtered.filter(
        (r) => r.cuisine.toLowerCase() === cuisine.toLowerCase(),
      );
    }

    // Apply neighborhood filter
    if (neighborhood) {
      filtered = filtered.filter(
        (r) => r.neighborhood.toLowerCase() === neighborhood.toLowerCase(),
      );
    }

    // Apply price range filter
    if (priceRange) {
      if (!["$", "$$", "$$$", "$$$$"].includes(priceRange)) {
        return errorHandler(
          res,
          400,
          "Price range must be one of: $, $$, $$$, $$$$",
        );
      }
      filtered = filtered.filter((r) => r.priceRange === priceRange);
    }

    // Apply minimum rating filter
    if (minRating) {
      const rating = parseFloat(minRating);
      if (isNaN(rating) || rating < 0 || rating > 5) {
        return errorHandler(
          res,
          400,
          "Minimum rating must be a number between 0 and 5",
        );
      }
      filtered = filtered.filter((r) => r.rating >= rating);
    }

    if (filtered.length === 0) {
      return errorHandler(
        res,
        404,
        "No restaurants found matching the filters",
      );
    }

    res.status(200).json({
      count: filtered.length,
      restaurants: filtered,
    });
  } catch (error) {
    errorHandler(res, 500, "Failed to filter restaurants");
  }
});

// 4. POST a new restaurant
app.post("/restaurants", (req, res) => {
  try {
    const {
      name,
      address,
      neighborhood,
      cuisine,
      priceRange,
      rating,
      description,
    } = req.body;

    // Validate required fields
    const validationError = validateRestaurant(
      name,
      address,
      neighborhood,
      cuisine,
      priceRange,
      rating,
    );
    if (validationError) {
      return errorHandler(res, 400, validationError);
    }

    const newRestaurant = {
      id:
        restaurants.length > 0
          ? Math.max(...restaurants.map((r) => r.id)) + 1
          : 1,
      name: name.trim(),
      address: address.trim(),
      neighborhood: neighborhood.trim(),
      cuisine: cuisine.trim(),
      priceRange: priceRange,
      rating: rating,
      description: description ? description.trim() : "",
    };

    restaurants.push(newRestaurant);
    res.status(201).json(newRestaurant);
  } catch (error) {
    errorHandler(res, 500, "Failed to create restaurant");
  }
});

// 5. PUT - Replace entire restaurant
app.put("/restaurants/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const {
      name,
      address,
      neighborhood,
      cuisine,
      priceRange,
      rating,
      description,
    } = req.body;

    if (isNaN(id)) {
      return errorHandler(res, 400, "Invalid ID format");
    }

    const validationError = validateRestaurant(
      name,
      address,
      neighborhood,
      cuisine,
      priceRange,
      rating,
    );
    if (validationError) {
      return errorHandler(res, 400, validationError);
    }

    const index = restaurants.findIndex((r) => r.id === id);

    if (index === -1) {
      return errorHandler(res, 404, `Restaurant with id ${id} not found`);
    }

    const updatedRestaurant = {
      id: id,
      name: name.trim(),
      address: address.trim(),
      neighborhood: neighborhood.trim(),
      cuisine: cuisine.trim(),
      priceRange: priceRange,
      rating: rating,
      description: description ? description.trim() : "",
    };

    restaurants[index] = updatedRestaurant;
    res.status(200).json(updatedRestaurant);
  } catch (error) {
    errorHandler(res, 500, "Failed to update restaurant");
  }
});

// 6. PATCH - Partially update restaurant
app.patch("/restaurants/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const {
      name,
      address,
      neighborhood,
      cuisine,
      priceRange,
      rating,
      description,
    } = req.body;

    if (isNaN(id)) {
      return errorHandler(res, 400, "Invalid ID format");
    }

    const index = restaurants.findIndex((r) => r.id === id);

    if (index === -1) {
      return errorHandler(res, 404, `Restaurant with id ${id} not found`);
    }

    const existing = restaurants[index];

    // Validate only provided fields
    if (
      name !== undefined &&
      (typeof name !== "string" || name.trim().length === 0)
    ) {
      return errorHandler(res, 400, "Name must be a non-empty string");
    }
    if (
      address !== undefined &&
      (typeof address !== "string" || address.trim().length === 0)
    ) {
      return errorHandler(res, 400, "Address must be a non-empty string");
    }
    if (
      neighborhood !== undefined &&
      (typeof neighborhood !== "string" || neighborhood.trim().length === 0)
    ) {
      return errorHandler(res, 400, "Neighborhood must be a non-empty string");
    }
    if (
      cuisine !== undefined &&
      (typeof cuisine !== "string" || cuisine.trim().length === 0)
    ) {
      return errorHandler(res, 400, "Cuisine must be a non-empty string");
    }
    if (
      priceRange !== undefined &&
      !["$", "$$", "$$$", "$$$$"].includes(priceRange)
    ) {
      return errorHandler(
        res,
        400,
        "Price range must be one of: $, $$, $$$, $$$$",
      );
    }
    if (
      rating !== undefined &&
      (typeof rating !== "number" || rating < 0 || rating > 5)
    ) {
      return errorHandler(res, 400, "Rating must be a number between 0 and 5");
    }

    const updatedRestaurant = {
      id: id,
      name: name ? name.trim() : existing.name,
      address: address ? address.trim() : existing.address,
      neighborhood: neighborhood ? neighborhood.trim() : existing.neighborhood,
      cuisine: cuisine ? cuisine.trim() : existing.cuisine,
      priceRange: priceRange || existing.priceRange,
      rating: rating !== undefined ? rating : existing.rating,
      description:
        description !== undefined ? description.trim() : existing.description,
    };

    restaurants[index] = updatedRestaurant;
    res.status(200).json(updatedRestaurant);
  } catch (error) {
    errorHandler(res, 500, "Failed to update restaurant");
  }
});

// 7. DELETE specific restaurant
app.delete("/restaurants/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return errorHandler(res, 400, "Invalid ID format");
    }

    const index = restaurants.findIndex((r) => r.id === id);

    if (index === -1) {
      return errorHandler(res, 404, `Restaurant with id ${id} not found`);
    }

    const deletedRestaurant = restaurants.splice(index, 1)[0];
    res.status(200).json({
      message: "Restaurant deleted successfully",
      restaurant: deletedRestaurant,
    });
  } catch (error) {
    errorHandler(res, 500, "Failed to delete restaurant");
  }
});

// 8. DELETE all restaurants (admin only)
app.delete("/all", (req, res) => {
  try {
    const userKey = req.query.key;

    if (!userKey) {
      return errorHandler(res, 400, "API key is required");
    }

    if (userKey !== masterKey) {
      return errorHandler(res, 401, "Unauthorized: Invalid API key");
    }

    const count = restaurants.length;
    restaurants = [];

    res.status(200).json({
      message: "All restaurants deleted successfully",
      count: count,
    });
  } catch (error) {
    errorHandler(res, 500, "Failed to delete restaurants");
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    restaurants: restaurants.length,
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  errorHandler(res, 404, "Route not found");
});

app.listen(port, () => {
  console.log(`Montreal Restaurant Finder API running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});

// Restaurant Data
let restaurants = [
  {
    id: 1,
    name: "Joe Beef",
    address: "2491 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
    neighborhood: "Little Burgundy",
    cuisine: "French",
    priceRange: "$$$",
    rating: 4.8,
    description:
      "Legendary steakhouse with creative French market cuisine, famous for lobster spaghetti",
  },
  {
    id: 2,
    name: "Toqué!",
    address: "900 Place Jean-Paul-Riopelle, Montreal, QC H2Z 2B2",
    neighborhood: "Downtown",
    cuisine: "Fine Dining",
    priceRange: "$$$$",
    rating: 4.7,
    description:
      "Quebec's most celebrated fine dining restaurant with innovative tasting menus",
  },
  {
    id: 3,
    name: "L'Express",
    address: "3927 Rue Saint-Denis, Montreal, QC H2W 2M4",
    neighborhood: "Le Plateau",
    cuisine: "French Bistro",
    priceRange: "$$",
    rating: 4.6,
    description:
      "Iconic Parisian-style bistro famous for steak frites and classic French fare",
  },
  {
    id: 4,
    name: "Damas",
    address: "1201 Avenue Van Horne, Montreal, QC H2V 1K4",
    neighborhood: "Outremont",
    cuisine: "Syrian",
    priceRange: "$$$",
    rating: 4.7,
    description:
      "Upscale Syrian restaurant with elegant decor and exquisite Middle Eastern cuisine",
  },
  {
    id: 5,
    name: "Liverpool House",
    address: "2501 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
    neighborhood: "Little Burgundy",
    cuisine: "Seafood",
    priceRange: "$$$",
    rating: 4.6,
    description:
      "Sister restaurant to Joe Beef, specializing in fresh seafood and wine",
  },
  {
    id: 6,
    name: "Vin Papillon",
    address: "2519 Rue Notre-Dame Ouest, Montreal, QC H3J 1N4",
    neighborhood: "Little Burgundy",
    cuisine: "Wine Bar",
    priceRange: "$$",
    rating: 4.5,
    description:
      "Natural wine bar with creative vegetable-focused small plates",
  },
  {
    id: 7,
    name: "Mon Lapin",
    address: "4528 Boulevard Saint-Laurent, Montreal, QC H2T 1R3",
    neighborhood: "Mile End",
    cuisine: "French Canadian",
    priceRange: "$$$",
    rating: 4.6,
    description: "Modern French-Canadian cuisine in a stylish setting",
  },
  {
    id: 8,
    name: "La Rôtisserie la Lune",
    address: "4525 Rue Drolet, Montreal, QC H2T 2G2",
    neighborhood: "Mile End",
    cuisine: "Rotisserie",
    priceRange: "$$",
    rating: 4.7,
    description:
      "Modern Quebec rotisserie with elevated classics from Mon Lapin team",
  },
  {
    id: 9,
    name: "Oncle Lee",
    address: "1235 Avenue Laurier Ouest, Montreal, QC H2V 2L2",
    neighborhood: "Mile End",
    cuisine: "Chinese",
    priceRange: "$$",
    rating: 4.5,
    description: "Contemporary Chinese cuisine adapted for Western palates",
  },
  {
    id: 10,
    name: "Hoogan & Beaufort",
    address: "4095 Rue Molson, Montreal, QC H1Y 3L1",
    neighborhood: "Hochelaga",
    cuisine: "French Canadian",
    priceRange: "$$$$",
    rating: 4.8,
    description:
      "Refined Quebecois cuisine using local ingredients in an industrial-chic space",
  },
  {
    id: 11,
    name: "Juliette & Chocolat",
    address: "Multiple locations",
    neighborhood: "Various",
    cuisine: "Cafe",
    priceRange: "$",
    rating: 4.3,
    description: "Popular brunch spot and chocolate cafe chain",
  },
  {
    id: 12,
    name: "Montreal Plaza",
    address: "6230 Rue Saint-Hubert, Montreal, QC H2S 2M2",
    neighborhood: "Rosemont",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.6,
    description: "Eclectic small plates and natural wines in a quirky setting",
  },
  {
    id: 13,
    name: "Beauties",
    address: "93 Avenue du Mont-Royal Ouest, Montreal, QC H2T 2S5",
    neighborhood: "Le Plateau",
    cuisine: "Diner",
    priceRange: "$",
    rating: 4.5,
    description:
      "Classic Montreal Jewish diner serving legendary brunch since 1942",
  },
  {
    id: 14,
    name: "St-Viateur Bagel",
    address: "263 Rue Saint-Viateur Ouest, Montreal, QC H2V 1Y1",
    neighborhood: "Mile End",
    cuisine: "Bakery",
    priceRange: "$",
    rating: 4.6,
    description: "Iconic Montreal bagel shop operating since 1957",
  },
  {
    id: 15,
    name: "Schwartz's Deli",
    address: "3895 Boulevard Saint-Laurent, Montreal, QC H2W 1X9",
    neighborhood: "Le Plateau",
    cuisine: "Deli",
    priceRange: "$",
    rating: 4.4,
    description:
      "Montreal institution famous for smoked meat sandwiches since 1928",
  },
  {
    id: 16,
    name: "Larrys",
    address: "9 Avenue Fairmount Ouest, Montreal, QC H2T 2M1",
    neighborhood: "Mile End",
    cuisine: "Contemporary",
    priceRange: "$$",
    rating: 4.5,
    description:
      "All-day neighborhood spot with creative menu and modern approach",
  },
  {
    id: 17,
    name: "Maison Publique",
    address: "4720 Rue Marquette, Montreal, QC H2J 3Y6",
    neighborhood: "Le Plateau",
    cuisine: "Gastropub",
    priceRange: "$$",
    rating: 4.6,
    description: "British-inspired gastropub with seasonal Quebec ingredients",
  },
  {
    id: 18,
    name: "Leméac",
    address: "1045 Avenue Laurier Ouest, Montreal, QC H2V 2L1",
    neighborhood: "Outremont",
    cuisine: "French Bistro",
    priceRange: "$$",
    rating: 4.5,
    description:
      "Classic French bistro with legendary late-night prix fixe menu",
  },
  {
    id: 19,
    name: "Bouillon Bilk",
    address: "1595 Boulevard Saint-Laurent, Montreal, QC H2X 2S9",
    neighborhood: "Downtown",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.7,
    description: "Inventive tasting menus in minimalist industrial setting",
  },
  {
    id: 20,
    name: "Okeya Kyujiro",
    address: "2003 Rue Peel, Montreal, QC H3A 1T8",
    neighborhood: "Downtown",
    cuisine: "Japanese Omakase",
    priceRange: "$$$$",
    rating: 4.8,
    description:
      "High-end omakase experience with seasonal Japanese ingredients",
  },
  {
    id: 21,
    name: "Heni",
    address: "360 Boulevard de Maisonneuve Ouest, Montreal, QC H3A 1L4",
    neighborhood: "Downtown",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.6,
    description: "Innovative cuisine with bold flavor combinations",
  },
  {
    id: 22,
    name: "Île de France",
    address: "705 Rue Sainte-Catherine Ouest, 9th Floor, Montreal, QC H3B 4G5",
    neighborhood: "Downtown",
    cuisine: "French",
    priceRange: "$$$$",
    rating: 4.7,
    description: "Restored iconic restaurant on the 9th floor of Eaton Centre",
  },
  {
    id: 23,
    name: "Kitano Shokudo",
    address: "5095 Rue de Lanaudière, Montreal, QC H2J 3P7",
    neighborhood: "Le Plateau",
    cuisine: "Japanese",
    priceRange: "$$",
    rating: 4.6,
    description:
      "Cozy Japanese bistro with handmade dishes and unique sake selection",
  },
  {
    id: 24,
    name: "La Spada",
    address: "5468 Boulevard Saint-Laurent, Montreal, QC H2T 1S1",
    neighborhood: "Mile End",
    cuisine: "Italian",
    priceRange: "$$",
    rating: 4.7,
    description: "Intimate Italian spot known for exceptional pasta dishes",
  },
  {
    id: 25,
    name: "Fiorellino",
    address: "3807 Rue Wellington, Montreal, QC H4G 1V2",
    neighborhood: "Verdun",
    cuisine: "Italian",
    priceRange: "$$",
    rating: 4.6,
    description:
      "Popular Italian restaurant with wood-fired pizzas and fresh pasta",
  },
  {
    id: 26,
    name: "Nora Gray",
    address: "1391 Rue Saint-Jacques, Montreal, QC H3C 4G6",
    neighborhood: "Little Burgundy",
    cuisine: "Italian",
    priceRange: "$$$",
    rating: 4.7,
    description:
      "Italian-inspired cuisine with seasonal ingredients and natural wines",
  },
  {
    id: 27,
    name: "Gibbys",
    address: "298 Place d'Youville, Montreal, QC H2Y 2A2",
    neighborhood: "Old Montreal",
    cuisine: "Steakhouse",
    priceRange: "$$$",
    rating: 4.5,
    description: "Classic steakhouse in a historic Old Montreal stone building",
  },
  {
    id: 28,
    name: "Modavie",
    address: "1 Rue Saint-Paul Ouest, Montreal, QC H2Y 1Y6",
    neighborhood: "Old Montreal",
    cuisine: "Mediterranean",
    priceRange: "$$",
    rating: 4.4,
    description: "Mediterranean cuisine with live jazz in Old Montreal",
  },
  {
    id: 29,
    name: "jjacques",
    address: "126 Rue Saint-Paul Ouest, Montreal, QC H2Y 1Z3",
    neighborhood: "Old Montreal",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.7,
    description:
      "Dreamlike cocktail bar and restaurant, ranked 10th best bar in Canada",
  },
  {
    id: 30,
    name: "Mare",
    address: "15 Rue de la Commune Est, Montreal, QC H2Y 1J1",
    neighborhood: "Old Montreal",
    cuisine: "Fine Dining",
    priceRange: "$$$$",
    rating: 4.6,
    description: "Refined high-end gastronomy in the Old Port",
  },
  {
    id: 31,
    name: "BALBOA",
    address: "138 Rue Saint-Paul Ouest, Montreal, QC H2Y 1Z5",
    neighborhood: "Old Montreal",
    cuisine: "Italian",
    priceRange: "$$",
    rating: 4.5,
    description: "Relaxed Italian dining on Saint-Paul Street",
  },
  {
    id: 32,
    name: "Sushi Nishinokaze",
    address: "177 Avenue Bernard Ouest, Montreal, QC H2T 2K4",
    neighborhood: "Mile End",
    cuisine: "Japanese Omakase",
    priceRange: "$$$$",
    rating: 4.9,
    description: "Intimate 8-seat Edomae-style omakase experience",
  },
  {
    id: 33,
    name: "Restaurant Limbo",
    address: "551 Rue de Bellechasse, Montreal, QC H2S 1X1",
    neighborhood: "Mile-Ex",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.6,
    description: "New contemporary spot in former Marconi space",
  },
  {
    id: 34,
    name: "Chez Greenberg",
    address: "5320 Avenue du Parc, Montreal, QC H2V 4G7",
    neighborhood: "Mile End",
    cuisine: "Deli",
    priceRange: "$$",
    rating: 4.5,
    description:
      "New Jewish deli featuring house-smoked salmon and traditional favorites",
  },
  {
    id: 35,
    name: "Les Canailles",
    address: "3854 Rue Ontario Est, Montreal, QC H1W 1S2",
    neighborhood: "Hochelaga",
    cuisine: "French",
    priceRange: "$$",
    rating: 4.7,
    description: "Bring-your-own-wine spot with refined French cuisine",
  },
  {
    id: 36,
    name: "Bouillon Albert",
    address: "2200 Rue Centre, Montreal, QC H3K 1J5",
    neighborhood: "Saint-Henri",
    cuisine: "French Bistro",
    priceRange: "$$",
    rating: 4.6,
    description: "Nostalgic French classics in a charming bistro setting",
  },
  {
    id: 37,
    name: "Osteria Giulia",
    address: "732 Rue Guy, Montreal, QC H3J 1V1",
    neighborhood: "Little Burgundy",
    cuisine: "Italian",
    priceRange: "$$$",
    rating: 4.8,
    description:
      "Colorful Italian restaurant in Saint-Henri with Roman classics",
  },
  {
    id: 38,
    name: "Molenne",
    address: "3618 Boulevard Saint-Laurent, Montreal, QC H2X 2V4",
    neighborhood: "Le Plateau",
    cuisine: "Brasserie",
    priceRange: "$$",
    rating: 4.5,
    description: "Montreal-style brasserie with generous, flavorful dishes",
  },
  {
    id: 39,
    name: "Roxy Focaccia",
    address: "7010 Rue Saint-Dominique, Montreal, QC H2S 3A6",
    neighborhood: "Little Italy",
    cuisine: "Italian",
    priceRange: "$",
    rating: 4.6,
    description: "Former Jean-Talon Market pop-up now with permanent location",
  },
  {
    id: 40,
    name: "Disco Mayo",
    address: "6837 Rue Clark, Montreal, QC H2S 3E9",
    neighborhood: "Little Italy",
    cuisine: "Italian",
    priceRange: "$",
    rating: 4.4,
    description:
      "Bottega-inspired gathering place for affordable Italian lunch",
  },
  {
    id: 41,
    name: "Limousine",
    address: "321 Rue Victoria, Saint-Lambert, QC J4P 2J4",
    neighborhood: "Saint-Lambert",
    cuisine: "Fine Dining",
    priceRange: "$$$$",
    rating: 4.7,
    description: "Gastronomic and cocktail experience in elegant setting",
  },
  {
    id: 42,
    name: "Motto",
    address: "170 Rue Saint-François-Xavier, Montreal, QC H2Y 1P3",
    neighborhood: "Old Montreal",
    cuisine: "Japanese",
    priceRange: "$$$",
    rating: 4.6,
    description: "Japanese restaurant specializing in hand-rolled temaki",
  },
  {
    id: 43,
    name: "Grille Nature",
    address: "13775 Boulevard Pierrefonds, Pierrefonds, QC H9A 1A7",
    neighborhood: "West Island",
    cuisine: "Casual Dining",
    priceRange: "$$",
    rating: 4.5,
    description: "David McMillan and Dereck Dammann's West Island spot",
  },
  {
    id: 44,
    name: "Bistro Amerigo",
    address:
      "201 Rue du Square-Sir-George-Étienne-Cartier, Montreal, QC H4C 3A4",
    neighborhood: "Saint-Henri",
    cuisine: "Italian",
    priceRange: "$$",
    rating: 4.6,
    description: "Italian comfort food by Chef Steve Marcone",
  },
  {
    id: 45,
    name: "Cadet",
    address: "1431 Boulevard Saint-Laurent, Montreal, QC H2X 2T1",
    neighborhood: "Downtown",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.6,
    description: "Creative contemporary cuisine with seasonal menu",
  },
  {
    id: 46,
    name: "Salle Climatisée",
    address: "700 Rue de Courcelle, Montreal, QC H4C 3C5",
    neighborhood: "Saint-Henri",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.7,
    description: "Inventive tasting menu in intimate setting",
  },
  {
    id: 47,
    name: "Pichai",
    address: "4351 Rue de Brébeuf, Montreal, QC H2J 3H7",
    neighborhood: "Le Plateau",
    cuisine: "Thai",
    priceRange: "$$",
    rating: 4.6,
    description: "Authentic Thai cuisine with vibrant flavors",
  },
  {
    id: 48,
    name: "Lawrence",
    address: "5201 Boulevard Saint-Laurent, Montreal, QC H2T 1R8",
    neighborhood: "Mile End",
    cuisine: "Contemporary",
    priceRange: "$$",
    rating: 4.5,
    description: "British-inspired brunch and dinner spot",
  },
  {
    id: 49,
    name: "Park Restaurant",
    address: "378 Avenue Victoria, Westmount, QC H3Z 2N4",
    neighborhood: "Westmount",
    cuisine: "Contemporary",
    priceRange: "$$$",
    rating: 4.7,
    description: "Upscale contemporary dining in elegant Westmount setting",
  },
  {
    id: 50,
    name: "Au Pied de Cochon",
    address: "536 Avenue Duluth Est, Montreal, QC H2L 1A9",
    neighborhood: "Le Plateau",
    cuisine: "French Canadian",
    priceRange: "$$$",
    rating: 4.6,
    description: "Iconic Quebecois restaurant famous for foie gras poutine",
  },
];
