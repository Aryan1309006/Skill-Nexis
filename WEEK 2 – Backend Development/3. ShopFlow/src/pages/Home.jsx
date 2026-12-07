import Dashboard from "../components/Dashboard/Dashboard";

function Home({ products, shoppingList, onTogglePurchased }) {
  return (
    <Dashboard
      products={products}
      shoppingList={shoppingList}
      onTogglePurchased={onTogglePurchased}
    />
  );
}

export default Home;
