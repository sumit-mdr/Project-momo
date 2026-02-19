import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const [recipes, setRecipes] = useState([]);

  const getRecipes = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/recipes");
      console.log(res.data.recipes);
      setRecipes(res.data.recipes);
    } catch (error) {
      console.log(error);
    }
  };

  const nav = useNavigate();

  useEffect(() => {
    getRecipes();
  }, []);

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
  };

  return (
    <div className="flex justify-center items-center py-30 p-20">
      {recipes.length > 0 ? (
        <div className="grid grid-cols-3 gap-4">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="px-4"
              onClick={() => {
                nav(`/product-details/${recipe.id}`, { state: recipe });
              }}
            >
              <div className="bg-white w-80 h-80 rounded-lg shadow-md p-4 text-center">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-50 object-cover rounded-lg"
                />
                <h2 className="text-xl font-semibold mt-3">{recipe.name}</h2>
                <h3 className="text-orange-600 text-2xl font-bold">
                  ${recipe.caloriesPerServing}
                </h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>No recipes found</div>
      )}
    </div>
  );
};

export default Menu;
