import SelectInput from "./inputs/SelectInput";

const FilterBar = ({ filters, onFilterChange }) => {
  const neighborhoodOptions = [
    { value: "", label: "All" },
    { value: "Little Burgundy", label: "Little Burgundy" },
    { value: "Downtown", label: "Downtown" },
    { value: "Le Plateau", label: "Le Plateau" },
    { value: "Outremont", label: "Outremont" },
    { value: "Mile End", label: "Mile End" },
    { value: "Hochelaga", label: "Hochelaga" },
    { value: "Rosemont", label: "Rosemont" },
    { value: "Old Montreal", label: "Old Montreal" },
    { value: "Saint-Henri", label: "Saint-Henri" },
    { value: "Little Italy", label: "Little Italy" },
    { value: "Verdun", label: "Verdun" },
    { value: "Westmount", label: "Westmount" },
    { value: "Mile-Ex", label: "Mile-Ex" },
  ];

  const cuisineOptions = [
    { value: "", label: "All" },
    { value: "French", label: "French" },
    { value: "French Bistro", label: "French Bistro" },
    { value: "French Canadian", label: "French Canadian" },
    { value: "Italian", label: "Italian" },
    { value: "Japanese", label: "Japanese" },
    { value: "Japanese Omakase", label: "Japanese Omakase" },
    { value: "Contemporary", label: "Contemporary" },
    { value: "Fine Dining", label: "Fine Dining" },
    { value: "Seafood", label: "Seafood" },
    { value: "Syrian", label: "Syrian" },
    { value: "Chinese", label: "Chinese" },
    { value: "Thai", label: "Thai" },
    { value: "Deli", label: "Deli" },
    { value: "Diner", label: "Diner" },
    { value: "Gastropub", label: "Gastropub" },
    { value: "Steakhouse", label: "Steakhouse" },
    { value: "Mediterranean", label: "Mediterranean" },
    { value: "Bakery", label: "Bakery" },
    { value: "Cafe", label: "Cafe" },
    { value: "Wine Bar", label: "Wine Bar" },
  ];

  const priceRangeOptions = [
    { value: "", label: "All" },
    { value: "$", label: "$" },
    { value: "$$", label: "$$" },
    { value: "$$$", label: "$$$" },
    { value: "$$$$", label: "$$$$" },
  ];

  const ratingOptions = [
    { value: "", label: "All" },
    { value: "4", label: "4+" },
    { value: "4.5", label: "4.5+" },
    { value: "4.7", label: "4.7+" },
  ];

  return (
    <div className="mb-6 p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-bold mb-2">Filter Restaurants</h3>
      <div className="grid grid-cols-2 gap-4">
        <SelectInput
          label="Neighborhood"
          name="neighborhood"
          value={filters.neighborhood}
          onChange={onFilterChange}
          options={neighborhoodOptions}
        />
        <SelectInput
          label="Cuisine"
          name="cuisine"
          value={filters.cuisine}
          onChange={onFilterChange}
          options={cuisineOptions}
        />
        <SelectInput
          label="Price Range"
          name="priceRange"
          value={filters.priceRange}
          onChange={onFilterChange}
          options={priceRangeOptions}
        />
        <SelectInput
          label="Min Rating"
          name="minRating"
          value={filters.minRating}
          onChange={onFilterChange}
          options={ratingOptions}
        />
      </div>
    </div>
  );
};

export default FilterBar;
