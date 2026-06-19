import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FoodCard from "../components/FoodCard";
import Footer from "../components/Footer";

function Home() {

  const foods = [
    { id: 1, name: "Pizza 🍕", price: 199 },
    { id: 2, name: "Burger 🍔", price: 149 },
    { id: 3, name: "Waffles 🧇", price: 129 },
    { id: 4, name: "Pasta 🍝", price: 179 },
    { id: 5, name: "Fries 🍟", price: 99 },
    { id: 6, name: "Sandwich 🥪", price: 119 }
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          width: "90%",
          margin: "50px auto"
        }}
      >
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            name={food.name}
            price={food.price}
          />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Home;