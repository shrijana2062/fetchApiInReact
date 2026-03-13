import { useEffect, useState } from "react";
import "./Home.css";

function Home() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const getRecipes = async () => {
      const res = await fetch("https://dummyjson.com/recipes");
      const data = await res.json();
      setRecipes(data.recipes);
    };
    getRecipes();
  }, []);

  return (
    <div>
      <h1>Recipes List</h1>
      <div className="recipes-container">
        {recipes.map((item) => (
          <div key={item.id} className="recipes-card">
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <div className="rating">⭐ {item.rating}</div>
            <div className="cuisine">{item.cuisine}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
