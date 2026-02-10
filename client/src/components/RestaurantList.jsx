import RestaurantCard from "./RestaurantCard";

const RestaurantList = ({ restaurants, deleteRestaurant }) => {
  if (restaurants.length === 0) {
    return <p className="text-center text-gray-500">No restaurants found</p>;
  }

  return (
    <div className="grid gap-4">
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          deleteRestaurant={deleteRestaurant}
        />
      ))}
    </div>
  );
};

export default RestaurantList;
