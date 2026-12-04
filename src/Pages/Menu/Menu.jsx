
import React, { useMemo, useState } from "react";
import "./Menu.css";

const categories = [
  "All Menu",
  "Cold & Hot",
  "Papad & Fries",
  "Chinese Soup",
  "Salad & Raita",
  "Chinese Starter",
  "Tandoori Khajana",
  "Pasta",
  "Baked Dish",
  "Noodles",
  "Chinese Rice",
  "Pizza",
  "Sandwich",
  "Burger",
  "Special Sizzler",
  "Kathiyawadi",
  "Indian Veg Garden",
  "Indian Paneer Surprise",
  "Kofta Curry",
  "Kaju & Cheese Curry",
  "Indian Tandoori Roti",
  "Dal",
  "Rice",
  "Dosa",
  "Uttapam",
  "Punjabi Fix Thali",
  "Milkshake",
  "Juice & Mocktail",
  "Dessert",
  "Biryani",
  "Veg Starters",
  "Non-Veg Starters",
  "Punjabi",
  "South Indian",
  "Chinese",
  "Rolls & Wraps",
  "Thali",
  "Dal & Rice",
  "Roti & Naan",
  "Soups",
  "Salads",
  "French Fries",
  "Momos",
  "Sizzlers",
  "Tandoori",
  "BBQ",
  "Seafood",
  "Gujarati Special",
  "Desserts",
  "Ice Cream",
  "Cakes",
  "Mocktails",
  "Beverages"
];

const menuItems = [
  {
    id: 1,
    name: "Royal Chicken Dum Biryani",
    category: "Biryani",
    description: "Aromatic basmati rice, tender chicken and royal spices.",
    price: 299,
    tag: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900"
  },
  {
    id: 2,
    name: "Paneer Tikka",
    category: "Veg Starters",
    description: "Soft paneer cubes marinated with traditional spices.",
    price: 249,
    tag: "CHEF'S SPECIAL",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900"
  },
  {
    id: 3,
    name: "Chicken Tandoori",
    category: "Non-Veg Starters",
    description: "Classic tandoori chicken with a smoky flavour.",
    price: 349,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=900"
  },
  {
    id: 4,
    name: "Paneer Butter Masala",
    category: "Punjabi",
    description: "Paneer in a rich, creamy tomato and butter gravy.",
    price: 279,
    tag: "HOUSE FAVOURITE",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900"
  },
  {
    id: 5,
    name: "Masala Dosa",
    category: "South Indian",
    description: "Crispy dosa served with potato masala and chutneys.",
    price: 149,
    tag: "",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900"
  },
  {
    id: 6,
    name: "Veg Hakka Noodles",
    category: "Chinese",
    description: "Wok-tossed noodles with fresh vegetables.",
    price: 199,
    tag: "",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900"
  },
  {
    id: 7,
    name: "Classic Margherita Pizza",
    category: "Pizza",
    description: "Mozzarella, tomato and fragrant Italian herbs.",
    price: 279,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
  },
  {
    id: 8,
    name: "Creamy Alfredo Pasta",
    category: "Pasta",
    description: "Italian pasta tossed in a creamy white sauce.",
    price: 259,
    tag: "",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900"
  },
  {
    id: 9,
    name: "Classic Cheese Burger",
    category: "Burger",
    description: "Juicy burger with cheese, lettuce and house sauce.",
    price: 189,
    tag: "",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
  },
  {
    id: 10,
    name: "Grilled Club Sandwich",
    category: "Sandwich",
    description: "Toasted sandwich with fresh vegetables and cheese.",
    price: 179,
    tag: "",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900"
  },
  {
    id: 11,
    name: "Paneer Kathi Roll",
    category: "Rolls & Wraps",
    description: "Spiced paneer wrapped in a soft flaky paratha.",
    price: 169,
    tag: "",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=900"
  },
  {
    id: 12,
    name: "Royal Gujarati Thali",
    category: "Thali",
    description: "A traditional spread of Gujarati favourites.",
    price: 349,
    tag: "SPECIAL",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900"
  },
  {
    id: 13,
    name: "Dal Tadka & Jeera Rice",
    category: "Dal & Rice",
    description: "Comforting yellow dal served with fragrant rice.",
    price: 199,
    tag: "",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900"
  },
  {
    id: 14,
    name: "Butter Naan",
    category: "Roti & Naan",
    description: "Freshly baked naan finished with melted butter.",
    price: 49,
    tag: "",
    image: "https://images.unsplash.com/photo-1600628422019-7f3e6b4a9c4a?w=900"
  },
  {
    id: 15,
    name: "Cream Of Tomato Soup",
    category: "Soups",
    description: "Smooth tomato soup with herbs and cream.",
    price: 129,
    tag: "",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900"
  },
  {
    id: 16,
    name: "Fresh Garden Salad",
    category: "Salads",
    description: "Fresh seasonal vegetables with a light dressing.",
    price: 149,
    tag: "",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900"
  },
  {
    id: 17,
    name: "Peri Peri French Fries",
    category: "French Fries",
    description: "Golden crispy fries tossed in peri peri seasoning.",
    price: 129,
    tag: "",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900"
  },
  {
    id: 18,
    name: "Steamed Veg Momos",
    category: "Momos",
    description: "Delicate dumplings served with spicy chutney.",
    price: 149,
    tag: "",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900"
  },
  {
    id: 19,
    name: "Paneer Sizzler",
    category: "Sizzlers",
    description: "Sizzling paneer with rice and seasonal vegetables.",
    price: 329,
    tag: "CHEF'S SPECIAL",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=900"
  },
  {
    id: 20,
    name: "Tandoori Paneer Platter",
    category: "Tandoori",
    description: "A flavourful platter of tandoori paneer bites.",
    price: 299,
    tag: "",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=900"
  },
  {
    id: 21,
    name: "BBQ Grilled Chicken",
    category: "BBQ",
    description: "Grilled chicken glazed with smoky BBQ sauce.",
    price: 379,
    tag: "",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=900"
  },
  {
    id: 22,
    name: "Grilled Fish",
    category: "Seafood",
    description: "Seasoned fish grilled and served with fresh sides.",
    price: 399,
    tag: "",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900"
  },
  {
    id: 23,
    name: "Gujarati Undhiyu",
    category: "Gujarati Special",
    description: "Traditional Gujarati mixed vegetable delicacy.",
    price: 229,
    tag: "LOCAL SPECIAL",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
  },
  {
    id: 24,
    name: "Chocolate Brownie",
    category: "Desserts",
    description: "Rich chocolate brownie for a sweet finish.",
    price: 149,
    tag: "",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900"
  },
  {
    id: 25,
    name: "Vanilla Ice Cream",
    category: "Ice Cream",
    description: "Classic creamy vanilla ice cream.",
    price: 99,
    tag: "",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900"
  },
  {
    id: 26,
    name: "Chocolate Truffle Cake",
    category: "Cakes",
    description: "Chocolate layers with a smooth truffle finish.",
    price: 179,
    tag: "",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900"
  },
  {
    id: 27,
    name: "Blue Lagoon Mocktail",
    category: "Mocktails",
    description: "A refreshing citrus drink with a cool finish.",
    price: 149,
    tag: "REFRESHING",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900"
  },
  {
    id: 28,
    name: "Fresh Lime Soda",
    category: "Beverages",
    description: "Fresh lime, soda and a touch of sweetness.",
    price: 79,
    tag: "",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=900"
  },
  {
    id: 29,
    name: "Masala Papad",
    category: "Papad & Fries",
    description: "Crispy papad topped with onion, tomato and fresh spices.",
    price: 79,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900"
  },
  {
    id: 30,
    name: "Sweet Corn Soup",
    category: "Chinese Soup",
    description: "Hot sweet corn soup with fresh vegetables.",
    price: 119,
    tag: "",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900"
  },
  {
    id: 31,
    name: "Cucumber Raita",
    category: "Salad & Raita",
    description: "Fresh yoghurt mixed with cucumber and mild spices.",
    price: 89,
    tag: "",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900"
  },
  {
    id: 32,
    name: "Crispy Veg Manchurian",
    category: "Chinese Starter",
    description: "Crispy vegetable balls tossed in Manchurian sauce.",
    price: 189,
    tag: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900"
  },
  {
    id: 33,
    name: "Tandoori Chicken Platter",
    category: "Tandoori Khajana",
    description: "Traditional tandoori preparation with aromatic spices.",
    price: 399,
    tag: "CHEF'S SPECIAL",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=900"
  },
  {
    id: 34,
    name: "Baked Macaroni",
    category: "Baked Dish",
    description: "Creamy macaroni baked with cheese and herbs.",
    price: 249,
    tag: "",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900"
  },
  {
    id: 35,
    name: "Schezwan Hakka Noodles",
    category: "Noodles",
    description: "Spicy noodles tossed with vegetables and Schezwan sauce.",
    price: 199,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900"
  },
  {
    id: 36,
    name: "Veg Fried Rice",
    category: "Chinese Rice",
    description: "Wok-fried rice with fresh vegetables and seasoning.",
    price: 189,
    tag: "",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900"
  },
  {
    id: 37,
    name: "Classic Veg Burger",
    category: "Burger",
    description: "Crispy vegetable patty with lettuce and special sauce.",
    price: 159,
    tag: "",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
  },
  {
    id: 38,
    name: "Royal Paneer Sizzler",
    category: "Special Sizzler",
    description: "Paneer served with rice, vegetables and sizzling sauce.",
    price: 349,
    tag: "CHEF'S SPECIAL",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=900"
  },
  {
    id: 39,
    name: "Kathiyawadi Special",
    category: "Kathiyawadi",
    description: "Authentic Kathiyawadi flavours with traditional spices.",
    price: 279,
    tag: "LOCAL SPECIAL",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900"
  },
  {
    id: 40,
    name: "Mix Veg Curry",
    category: "Indian Veg Garden",
    description: "Seasonal vegetables cooked in a delicious Indian gravy.",
    price: 229,
    tag: "",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900"
  },
  {
    id: 41,
    name: "Paneer Lababdar",
    category: "Indian Paneer Surprise",
    description: "Soft paneer cooked in a rich tomato and cashew gravy.",
    price: 289,
    tag: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900"
  },
  {
    id: 42,
    name: "Malai Kofta Curry",
    category: "Kofta Curry",
    description: "Soft kofta dumplings in a creamy traditional gravy.",
    price: 269,
    tag: "",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900"
  },
  {
    id: 43,
    name: "Kaju Curry",
    category: "Kaju & Cheese Curry",
    description: "Cashews cooked in a rich, creamy Indian gravy.",
    price: 299,
    tag: "SPECIAL",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900"
  },
  {
    id: 44,
    name: "Garlic Butter Naan",
    category: "Indian Tandoori Roti",
    description: "Fresh tandoor-baked naan with garlic and butter.",
    price: 69,
    tag: "",
    image: "https://images.unsplash.com/photo-1600628422019-7f3e6b4a9c4a?w=900"
  },
  {
    id: 45,
    name: "Dal Fry",
    category: "Dal",
    description: "Yellow lentils tempered with garlic and Indian spices.",
    price: 169,
    tag: "",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900"
  },
  {
    id: 46,
    name: "Jeera Rice",
    category: "Rice",
    description: "Fragrant basmati rice tempered with cumin seeds.",
    price: 149,
    tag: "",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900"
  },
  {
    id: 47,
    name: "Masala Uttapam",
    category: "Uttapam",
    description: "Soft South Indian pancake topped with vegetables.",
    price: 159,
    tag: "",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900"
  },
  {
    id: 48,
    name: "Punjabi Special Thali",
    category: "Punjabi Fix Thali",
    description: "Complete Punjabi meal with curry, dal, roti and rice.",
    price: 329,
    tag: "SPECIAL",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900"
  },
  {
    id: 49,
    name: "Chocolate Milkshake",
    category: "Milkshake",
    description: "Rich and creamy chocolate milkshake.",
    price: 149,
    tag: "",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900"
  },
  {
    id: 50,
    name: "Fresh Fruit Juice",
    category: "Juice & Mocktail",
    description: "Refreshing fruit juice prepared fresh.",
    price: 119,
    tag: "",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900"
  },
  {
    id: 51,
    name: "Chocolate Lava Cake",
    category: "Dessert",
    description: "Warm chocolate cake with a rich molten centre.",
    price: 169,
    tag: "MUST TRY",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900"
  },
  {
    id: 52,
    name: "Hot Coffee",
    category: "Cold & Hot",
    description: "Freshly brewed aromatic hot coffee.",
    price: 79,
    tag: "",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900"
  },
  {
    id: 53,
    name: "Mysore Masala Dosa",
    category: "Dosa",
    description: "Crispy dosa filled with spiced potato masala.",
    price: 169,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=900"
  }
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All Menu");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "All Menu" ||
        item.category === activeCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <main className="menu-page">

      {/* HERO SECTION */}
      <section className="menu-hero">
        <div className="menu-hero-content">
          <span className="menu-eyebrow">A TASTE OF ROYALTY</span>

          <h1>Our <span>Menu</span></h1>

          <p>
            Discover delicious flavours, carefully prepared
            with fresh ingredients and passion.
          </p>

          <a href="#food-menu" className="menu-hero-button">
            EXPLORE OUR MENU <span>↘</span>
          </a>
        </div>

        <div className="menu-hero-caption">
          <span>FRESH INGREDIENTS</span>
          <span>EXCEPTIONAL FLAVOURS</span>
          <span>MEMORABLE MOMENTS</span>
        </div>
      </section>

      {/* MENU SECTION */}
      <section className="menu-main" id="food-menu">

        <div className="menu-heading">
          <span className="menu-eyebrow">EXPLORE OUR COLLECTION</span>

          <h2>
            Discover The <span>Flavours</span>
          </h2>

          <p>From traditional favourites to modern creations.</p>
        </div>

        {/* SEARCH */}
        <div className="menu-toolbar">

          <div className="menu-toolbar-title">
            <span>OUR FOOD MENU</span>
            <small>{filteredItems.length} dishes available</small>
          </div>

          <div className="menu-search">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search your favourite food..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

        </div>

        {/* CATEGORY SLIDER */}
        <div className="menu-category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "menu-category active"
                  : "menu-category"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* RESULT HEADING */}
        <div className="menu-results-heading">
          <h3>
            {activeCategory === "All Menu"
              ? "All Dishes"
              : activeCategory}
          </h3>

          <span>{filteredItems.length} ITEMS</span>
        </div>

        {/* FOOD CARDS */}
        {filteredItems.length > 0 ? (
          <div className="menu-food-grid">

            {filteredItems.map((item) => (
              <article className="menu-food-card" key={item.id}>

                <div className="menu-food-image">

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="food-image-link"
                    aria-label={`View ${item.name} photo`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />
                  </a>

                  {item.tag && (
                    <span className="menu-food-tag">
                      {item.tag}
                    </span>
                  )}

                  <span className="menu-food-number">
                    {String(item.id).padStart(2, "0")}
                  </span>

                </div>

                <div className="menu-food-content">

                  <span className="menu-food-category">
                    {item.category}
                  </span>

                  <div className="menu-food-title">
                    <h3>{item.name}</h3>
                    <strong>₹{item.price}</strong>
                  </div>

                  <p>{item.description}</p>

                  <div className="menu-food-bottom">
                    <span>
                      <i></i> FRESHLY PREPARED
                    </span>

                    <a
                      href={item.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="menu-food-arrow"
                      aria-label={`Open ${item.name} photo`}
                    >
                      ↗
                    </a>
                  </div>

                </div>
              </article>
            ))}

          </div>
        ) : (

          <div className="menu-empty">
            <span>✦</span>
            <h3>No dishes found</h3>

            <p>
              Try another category or search for a different dish.
            </p>

            <button
              onClick={() => {
                setActiveCategory("All Menu");
                setSearchTerm("");
              }}
            >
              VIEW ALL DISHES
            </button>
          </div>

        )}

      </section>

      {/* BOTTOM BANNER */}
      <section className="menu-bottom-banner">

        <span className="menu-eyebrow">
          MADE WITH PASSION
        </span>

        <h2>
          Good Food. Great <span>Memories.</span>
        </h2>

        <p>
          Every dish tells a story. Come and taste yours.
        </p>

      </section>

    </main>
  );
}

export default Menu;
