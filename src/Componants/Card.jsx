

function Card() {
  const cards = [
    {
      image: "./card1.jpg",
      title: " New Arrival",
      description: "Soft and comfortable material — perfect for everyday wear.",
    },
    {
      image:  "./card2.jpg",
      title: " Best Seller",
      description:
        "Stylish design with a premium feel — makes you stand out anywhere.",
    },
    {
      image: "./card3.jpg",
      title: " Featured Product",
      description:
        "Lightweight and breathable — gives you a relaxed and cozy feel.",
    },
    {
      image:  "./card4.jpg",
      title: " Trending Now",
      description:
        "Modern look and smooth texture — perfect mix of comfort and style.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      {/* Main Title */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        🛍️ Product Suitable
      </h1>

      {/* Card Container */}
      <div className="flex flex-wrap justify-center gap-6 max-w-6xl">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white w-64 h-80 shadow-lg rounded-2xl overflow-hidden transform hover:scale-105 transition duration-300 flex flex-col"
          >
            {/* Image */}
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-40 object-cover"
            />

            {/* Content */}
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold mb-1 text-gray-800">
                  {card.title}
                </h2>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>

              {/* Button */}
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-red-500 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
