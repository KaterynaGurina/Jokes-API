import { useState } from "react";
import RestaurantList from "./components/RestaurantList";
import FilterBar from "./components/FilterBar";

const App = () => {
  const [restaurants, setRestaurants] = useState([
    {
      id: 1,
      name: "Joe Beef",
      address: "2491 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
      neighborhood: "Little Burgundy",
      cuisine: "French",
      priceRange: "$$$",
      rating: 4.8,
      description: "Legendary steakhouse with creative French market cuisine",
    },
  ]);

  const [filters, setFilters] = useState({
    neighborhood: "",
    cuisine: "",
    priceRange: "",
    minRating: "",
  });

  const onFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const deleteRestaurant = (id) => {
    setRestaurants(restaurants.filter((r) => r.id !== id));
  };

  // Filter restaurants based on current filter values
  const filteredRestaurants = restaurants.filter((r) => {
    if (filters.neighborhood && r.neighborhood !== filters.neighborhood)
      return false;
    if (filters.cuisine && r.cuisine !== filters.cuisine) return false;
    if (filters.priceRange && r.priceRange !== filters.priceRange) return false;
    if (filters.minRating && r.rating < parseFloat(filters.minRating))
      return false;
    return true;
  });

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Restaurant Search</h2>
      <FilterBar filters={filters} onFilterChange={onFilterChange} />
      <button
        // <RestaurantList
        restaurants={filteredRestaurants}
        deleteRestaurant={deleteRestaurant}
      />
    </div>
  );
};

export default App;
