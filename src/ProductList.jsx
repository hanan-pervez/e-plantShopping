import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import "./ProductList.css";

const PLANT_CATEGORIES = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        image:
          "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
        cost: "$15",
        description: "Produces oxygen at night, improving air quality.",
      },
      {
        name: "Spider Plant",
        image:
          "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
        cost: "$12",
        description: "Filters formaldehyde and xylene from the air.",
      },
      {
        name: "Peace Lily",
        image:
          "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
        cost: "$18",
        description: "Removes mold spores and purifies the air.",
      },
      {
        name: "Boston Fern",
        image:
          "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
        cost: "$20",
        description: "Adds humidity to the air and removes toxins.",
      },
      {
        name: "Rubber Plant",
        image:
          "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
        cost: "$17",
        description: "Easy to care for and effective at removing toxins.",
      },
      {
        name: "Aloe Vera",
        image:
          "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
        cost: "$14",
        description: "Purifies the air and has healing properties for skin.",
      },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image:
          "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop",
        cost: "$20",
        description: "Calming scent, used in aromatherapy.",
      },
      {
        name: "Jasmine",
        image:
          "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop",
        cost: "$18",
        description: "Sweet fragrance, promotes relaxation.",
      },
      {
        name: "Rosemary",
        image:
          "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
        cost: "$15",
        description: "Invigorating scent, often used in cooking.",
      },
      {
        name: "Mint",
        image:
          "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
        cost: "$12",
        description: "Refreshing aroma, used in teas and cooking.",
      },
      {
        name: "Lemon Balm",
        image:
          "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
        cost: "$14",
        description: "Citrusy scent, relieves stress and promotes sleep.",
      },
      {
        name: "Hyacinth",
        image:
          "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
        cost: "$22",
        description:
          "Hyacinth is a beautiful flowering plant known for its fragrance.",
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  return (
    <main className="product-listing-main">
      {PLANT_CATEGORIES.map((group) => (
        <section key={group.category} className="category-block">
          <div className="category-header-wrap">
            <h2 className="category-title">{group.category}</h2>
          </div>

          <div className="plants-grid">
            {group.plants.map((plant) => {
              const added = isInCart(plant.name);
              return (
                <article key={plant.name} className="plant-card">
                  <span className="sale-tag">SALE</span>
                  <h3 className="plant-name">{plant.name}</h3>
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-thumb"
                  />
                  <div className="plant-price">{plant.cost}</div>
                  <p className="plant-desc">{plant.description}</p>
                  <button
                    type="button"
                    className={`add-to-cart-btn ${added ? "is-added" : ""}`}
                    disabled={added}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {added ? "Added to Cart" : "Add to Cart"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

export default ProductList;