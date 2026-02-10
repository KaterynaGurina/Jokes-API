const RestaurantCard = ({ restaurant, deleteRestaurant }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md border-l-4 border-gray-400">
      <h3 className="text-lg font-bold">{restaurant.name}</h3>

      <p className="text-sm text-gray-600">
        <strong>Address: </strong>
        {restaurant.address}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Neighborhood: </strong>
        {restaurant.neighborhood}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Cuisine: </strong>
        {restaurant.cuisine}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Price Range: </strong>
        {restaurant.priceRange}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Rating: </strong>
        {restaurant.rating}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Description: </strong>
        {restaurant.description}
      </p>
      <button
        className="mt-3 text-red-500 hover:text-red-700 cursor-pointer transition"
        onClick={() => deleteRestaurant(restaurant.id)}
      >
        🗑 Delete
      </button>
    </div>
  );
};

export default RestaurantCard;
