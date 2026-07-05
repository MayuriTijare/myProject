import "./Categories.css";

const Categories = () => {
  const categories = [
    {
      name: "Men",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22",
    },

    {
      name: "Women",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    },

    {
      name: "Kids",
      image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4",
    },

    {
      name: "Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];

  return (
    <section className="shop-category">
      <h2>Shop By Category</h2>

      <div className="category-wrapper">
        {categories.map((item) => (
          <div className="category-card">
            <img src={item.image} />

            <div>
              <h3>{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
