import "./CategoryMenu.css";

const CategoryMenu = ({ selectedCategory, setSelectedCategory }) => {
  const categories = ["Shirt", "T-Shirt", "Jeans", "Shoes"];

  return (
    <div className="category-menu">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={selectedCategory === category ? "active" : ""}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryMenu;
