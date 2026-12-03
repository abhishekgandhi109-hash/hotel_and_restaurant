
import React, { useState, useEffect } from "react";
import "./Menu.css";

const fallbackImage =
  "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=85";

const dishes = [
  {
    id: 1,
    name: "Truffle Mushroom Pizza",
    category: "SIGNATURE PIZZA",
    price: 349,
    tag: "CHEF'S SPECIAL",
    description: "Wood-fired pizza topped with truffle sauce, fresh mushrooms and mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85"
  },
  {
    id: 2,
    name: "Smoky Paneer Tikka",
    category: "INDIAN STARTER",
    price: 279,
    tag: "BESTSELLER",
    description: "Soft paneer cubes marinated in aromatic spices and grilled to perfection.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&q=85"
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    category: "ITALIAN CLASSIC",
    price: 329,
    tag: "POPULAR",
    description: "Delicious pasta tossed in a rich and creamy Alfredo sauce.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&q=85"
  },
  {
    id: 4,
    name: "Royal Veg Thali",
    category: "INDIAN SPECIAL",
    price: 399,
    tag: "ROYAL CHOICE",
    description: "A traditional Indian platter featuring a selection of delicious dishes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85"
  },
  {
    id: 5,
    name: "Crispy Mexican Burger",
    category: "GOURMET BURGER",
    price: 259,
    tag: "FAVOURITE",
    description: "A crispy veggie patty with fresh vegetables and a spicy Mexican sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85"
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    category: "SIGNATURE DESSERT",
    price: 199,
    tag: "SWEET SPECIAL",
    description: "A rich chocolate cake with a warm, soft chocolate centre.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85"
  },
  {
    id: 7,
    name: "Peri Peri French Fries",
    category: "CRISPY STARTER",
    price: 179,
    tag: "SPICY SPECIAL",
    description: "Golden crispy fries tossed with a delicious peri peri seasoning.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85"
  },
  {
    id: 8,
    name: "Malai Kofta Curry",
    category: "INDIAN MAIN COURSE",
    price: 329,
    tag: "CHEF'S SPECIAL",
    description: "Soft kofta dumplings served in a rich and creamy Indian gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85"
  },
  {
    id: 9,
    name: "Classic Margherita Pizza",
    category: "SIGNATURE PIZZA",
    price: 299,
    tag: "CLASSIC FAVOURITE",
    description: "Classic pizza topped with fresh tomatoes, mozzarella and basil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85"
  },
  {
    id: 10,
    name: "Sizzling Brownie",
    category: "SIGNATURE DESSERT",
    price: 249,
    tag: "MUST TRY",
    description: "Warm chocolate brownie served with a delicious dessert topping.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85"
  },
  {
    id: 11,
    name: "Mango Cheesecake",
    category: "SIGNATURE DESSERT",
    price: 229,
    tag: "SEASONAL SPECIAL",
    description: "Smooth and creamy cheesecake with a sweet mango topping.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85"
  },
  {
    id: 12,
    name: "Veg Hakka Noodles",
    category: "CHINESE SPECIAL",
    price: 219,
    tag: "POPULAR",
    description: "Stir-fried noodles tossed with fresh vegetables and Chinese sauces.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900&q=85"
  },
  {
    id: 13,
    name: "Strawberry Milkshake",
    category: "COLD BEVERAGE",
    price: 159,
    tag: "REFRESHING",
    description: "A chilled and creamy strawberry milkshake made with sweet strawberries.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85"
  },
  {
    id: 14,
    name: "Paneer Butter Masala",
    category: "INDIAN MAIN COURSE",
    price: 349,
    tag: "BESTSELLER",
    description: "Fresh paneer cooked in a rich tomato, butter and cream gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85"
  },
  {
    id: 15,
    name: "Royal Hyderabadi Veg Dum Biryani",
    category: "SIGNATURE BIRYANI",
    price: 329,
    tag: "CHEF'S SPECIAL",
    description: "Fragrant basmati rice layered with fresh vegetables, saffron and authentic Hyderabadi spices.",
    image: "https://cdn.craftmymeals.com/recipes/hyderabadi-vegetable-biryani.webp"
  },
  {
    id: 16,
    name: "Paneer Tikka Biryani",
    category: "SIGNATURE BIRYANI",
    price: 349,
    tag: "BESTSELLER",
    description: "Aromatic basmati rice combined with smoky paneer tikka and traditional biryani masala.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900&q=85"
  },
  {
    id: 17,
    name: "Gujarati Royal Thali",
    category: "INDIAN SPECIAL",
    price: 399,
    tag: "ROYAL CHOICE",
    description: "A traditional Gujarati feast with delicious curries, dal, kadhi, rotis, rice and accompaniments.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85"
  },
  {
    id: 18,
    name: "Punjabi Special Thali",
    category: "INDIAN SPECIAL",
    price: 449,
    tag: "POPULAR",
    description: "A rich Punjabi platter featuring paneer curry, dal makhani, naan, rice and tasty sides.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85"
  },
  {
  id: 19,
  name: "Veg Dum Biryani",
  category: "SIGNATURE BIRYANI",
  price: 299,
  tag: "MUST TRY",
  description: "Slow-cooked basmati rice with fresh vegetables, herbs and aromatic Indian spices.",
  image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2025/5/8/fa70ff7c-e8d6-4e28-a258-4c94cf397f8c_349e2414-51ab-4d17-9e6f-26e14068f47f.jpg"
},
  {
    id: 20,
    name: "Classic Vanilla Ice Cream",
    category: "ICE CREAM",
    price: 99,
    tag: "CLASSIC FAVOURITE",
    description: "Smooth and creamy vanilla ice cream made with a rich milky flavour.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=900&q=85"
  },
  {
    id: 21,
    name: "Belgian Chocolate Ice Cream",
    category: "ICE CREAM",
    price: 149,
    tag: "CHOCOLATE SPECIAL",
    description: "Rich Belgian chocolate ice cream with a deep and delicious cocoa taste.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=85"
  },
  {
    id: 22,
    name: "Strawberry Ice Cream",
    category: "ICE CREAM",
    price: 129,
    tag: "FRUITY DELIGHT",
    description: "Sweet and refreshing strawberry ice cream with a fruity flavour.",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=900&q=85"
  },
  {
  id: 23,
  name: "Mango Ice Cream",
  category: "ICE CREAM",
  price: 139,
  tag: "SEASONAL SPECIAL",
  description: "Creamy mango ice cream prepared with a delicious tropical mango flavour.",
  image: "https://www.coldlove.in/cdn/shop/products/fresh-mango-ice-cream-coldlove.jpg?v=1690349373&width=1445"
},
{
    id: 31,
    name: "Pesto Paneer Pizza",
    category: "SIGNATURE PIZZA",
    price: 379,
    tag: "MUST TRY",
    description: "Italian pesto sauce, paneer, mozzarella and fresh basil."
  },
  {
    id: 24,
    name: "Pistachio Ice Cream",
    category: "ICE CREAM",
    price: 159,
    tag: "ROYAL SPECIAL",
    description: "Delicious pistachio ice cream with a nutty flavour and creamy texture.",
    image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=900&q=85"
  },
  {
    id: 25,
    name: "Butterscotch Crunch",
    category: "ICE CREAM",
    price: 129,
    tag: "BESTSELLER",
    description: "Creamy butterscotch ice cream with crunchy caramel pieces.",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=900&q=85"
  },
  {
    id: 26,
    name: "Cookies and Cream",
    category: "ICE CREAM",
    price: 149,
    tag: "MUST TRY",
    description: "Creamy vanilla ice cream blended with delicious chocolate cookie pieces.",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=900&q=85"
  },
  {
  id: 27,
  name: "Kesar Pista Kulfi",
  category: "ICE CREAM",
  price: 119,
  tag: "INDIAN SPECIAL",
  description: "Traditional Indian kulfi flavoured with saffron, milk and crunchy pistachios.",
  image: "https://static.toiimg.com/photo/84786580.cms"
}
];

// Sort all dishes alphabetically
const sortedDishes = [...dishes].sort((a, b) =>
  a.name.localeCompare(b.name)
);

// Keep ICE CREAM last in category order
const categories = [
  ...new Set(dishes.map((dish) => dish.category))
];

function FoodImage({ src, alt }) {
  const [imageSrc, setImageSrc] = useState(src || fallbackImage);

  useEffect(() => {
    setImageSrc(src || fallbackImage);
  }, [src]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading="lazy"
      onError={() => setImageSrc(fallbackImage)}
    />
  );
}

function Menu() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const activeDish = sortedDishes[activeIndex];

  const filteredDishes = sortedDishes.filter((dish) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      dish.name.toLowerCase().includes(search) ||
      dish.category.toLowerCase().includes(search) ||
      dish.description.toLowerCase().includes(search) ||
      dish.tag.toLowerCase().includes(search)
    );
  });

  const visibleCategories = categories.filter((category) =>
    filteredDishes.some((dish) => dish.category === category)
  );

  const nextDish = () => {
    setActiveIndex((prev) => (prev + 1) % sortedDishes.length);
  };

  const prevDish = () => {
    setActiveIndex((prev) =>
      prev === 0 ? sortedDishes.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sortedDishes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const addToCart = (dish) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === dish.id);

      if (existing) {
        return previous.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...dish, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const goToCategory = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <main className="rotunda-menu">

      {/* HERO */}

      <section className="rotunda-hero">
        <div className="menu-heading">
          <span className="heading-small">
            AN EXPERIENCE OF FINE DINING
          </span>

          <h1>
            A World of <span>FLAVOUR</span>
          </h1>

          <p>
            Discover extraordinary dishes, crafted with passion
            and served with love.
          </p>
        </div>

        <div className="food-showcase">
          <div className="dish-details">
            <span className="dish-number">
              {String(activeIndex + 1).padStart(2, "0")} / 27
            </span>

            <div className="dish-line"></div>

            <span className="dish-category">
              {activeDish.category}
            </span>

            <h2>{activeDish.name}</h2>

            <p className="dish-description">
              {activeDish.description}
            </p>

            <span className="dish-tag">
              ✦ {activeDish.tag}
            </span>

            <div className="dish-bottom">
              <h3>₹{activeDish.price}</h3>

              <button onClick={() => addToCart(activeDish)}>
                ADD TO ORDER <span>↗</span>
              </button>
            </div>
          </div>

          <div className="platter-area">
            <div className="platter-glow"></div>

            <div className="platter">
              <div className="platter-inner">
                <FoodImage
                  key={activeDish.id}
                  src={activeDish.image}
                  alt={activeDish.name}
                />
              </div>
            </div>

            <span className="floating-star star-one">✦</span>
            <span className="floating-star star-two">✧</span>
          </div>

          <div className="dish-preview-list">
            {sortedDishes.map((dish, index) => (
              <button
                key={dish.id}
                className={`preview-item ${
                  activeIndex === index ? "selected" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${dish.name}`}
              >
                <FoodImage src={dish.image} alt={dish.name} />
              </button>
            ))}
          </div>
        </div>

        <div className="slider-footer">
          <div className="slider-counter">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${((activeIndex + 1) / sortedDishes.length) * 100}%`
                }}
              ></div>
            </div>

            <span>27</span>
          </div>

          <div className="slider-controls">
            <button onClick={prevDish} aria-label="Previous dish">
              ←
            </button>

            <button onClick={nextDish} aria-label="Next dish">
              →
            </button>
          </div>

          <span className="slider-caption">
            DISCOVER OUR SIGNATURE COLLECTION
          </span>
        </div>
      </section>

      {/* COMPLETE MENU */}

      <section className="all-menu-section" id="all-menu">
        <div className="all-menu-heading">
          <span>EXPLORE OUR COLLECTION</span>

          <h2>
            Our <strong>Delicious Menu</strong>
          </h2>

          <p>
            Discover our carefully prepared selection of signature dishes.
          </p>
        </div>

        {/* SEARCH */}

        <div className="menu-search-wrapper">
          <div className="menu-search-box">
            <span className="search-icon">⌕</span>

            <input
              type="search"
              placeholder="Search dishes, categories or flavours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search menu"
            />

            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>
            )}
          </div>

          <p className="search-result-count">
            {searchTerm
              ? `${filteredDishes.length} dish(es) found`
              : `${dishes.length} delicious dishes available`}
          </p>
        </div>

        {/* CATEGORY FILTER */}

        <div className="category-filter">
          {visibleCategories.map((category) => (
            <button
              key={category}
              onClick={() => {
                const categoryIndex = categories.indexOf(category);
                goToCategory(`menu-category-${categoryIndex}`);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* CATEGORY-WISE MENU */}

        {visibleCategories.length > 0 ? (
          visibleCategories.map((category) => {
            const categoryIndex = categories.indexOf(category);

            const categoryDishes = filteredDishes
              .filter((dish) => dish.category === category)
              .sort((a, b) => a.name.localeCompare(b.name));

            return (
              <section
                className="separate-menu-category"
                id={`menu-category-${categoryIndex}`}
                key={category}
              >
                <div className="separate-category-heading">
                  <div>
                    <span>
                      ✦ CATEGORY {String(categoryIndex + 1).padStart(2, "0")}
                    </span>

                    <h2>
                      {category === "ICE CREAM"
                        ? "Ice Cream Collection"
                        : category}
                    </h2>
                  </div>

                  <p>{categoryDishes.length} Delicious Items</p>
                </div>

                <div className="all-menu-grid">
                  {categoryDishes.map((dish) => (
                    <article className="menu-card" key={dish.id}>
                      <div className="menu-card-image">
                        <FoodImage
                          src={dish.image}
                          alt={dish.name}
                        />

                        <span className="menu-card-tag">
                          {dish.tag}
                        </span>
                      </div>

                      <div className="menu-card-content">
                        <span className="menu-card-category">
                          {dish.category}
                        </span>

                        <h3>{dish.name}</h3>

                        <p>{dish.description}</p>

                        <div className="menu-card-bottom">
                          <strong>₹{dish.price}</strong>

                          <button onClick={() => addToCart(dish)}>
                            ADD +
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="no-menu-results">
            <span>⌕</span>
            <h3>No dishes found</h3>

            <p>
              We couldn't find a dish matching "{searchTerm}".
              Try another food name or category.
            </p>

            <button onClick={() => setSearchTerm("")}>
              VIEW ALL DISHES
            </button>
          </div>
        )}
      </section>

      {/* CART SUMMARY */}

      <section className="menu-cart-section">
        <div>
          <span>✦ YOUR ROYAL SELECTION</span>
          <h2>{cartCount} Items Selected</h2>
          <p>Enjoy your favourite dishes.</p>
        </div>

        <div className="cart-summary">
          <strong>₹{cartTotal}</strong>

          <button onClick={() => setCart([])}>
            CLEAR CART
          </button>
        </div>
      </section>

      {/* CART ITEMS */}

      {cart.length > 0 && (
        <section className="cart-items-section">
          <h3>Your Selected Dishes</h3>

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <span>{item.name}</span>

              <div className="quantity-controls">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  aria-label={`Remove one ${item.name}`}
                >
                  −
                </button>

                <strong>{item.quantity}</strong>

                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  aria-label={`Add one ${item.name}`}
                >
                  +
                </button>
              </div>

              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}
        </section>
      )}

      {/* FOOTER */}

      <footer className="menu-footer">
        <span>✦ THE ROYAL TABLE ✦</span>
        <p>CRAFTED WITH PASSION · SERVED WITH LOVE</p>
      </footer>
    </main>
  );
}

export default Menu;