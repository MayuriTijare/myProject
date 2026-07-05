import "./Offers.css";

const Offers = () => {
  const offers = [
    {
      title: "Summer Sale",
      discount: "50% OFF",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    },

    {
      title: "New Arrivals",
      discount: "30% OFF",
      image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc",
    },

    {
      title: "Weekend Offer",
      discount: "40% OFF",
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    },
  ];

  return (
    <section className="offers">
      <h2>Latest Offers</h2>

      <div className="offer-container">
        {offers.map((offer, index) => (
          <div className="offer-card" key={index}>
            <img src={offer.image} />

            <div className="offer-content">
              <h3>{offer.title}</h3>

              <p>{offer.discount}</p>

              <button>Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offers;
