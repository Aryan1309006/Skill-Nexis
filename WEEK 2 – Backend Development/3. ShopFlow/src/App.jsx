import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import products from "./data/products";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProductDetails from "./pages/ProductDetails";
import Shop from "./pages/Shop";
import ShoppingListPage from "./pages/ShoppingListPage";

const STORAGE_KEY = "shopflow_shopping_list";

function loadInitialShoppingList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [shoppingList, setShoppingList] = useState(loadInitialShoppingList);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shoppingList));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [shoppingList]);

  const pendingCount = shoppingList.filter((item) => !item.purchased).length;

  useEffect(() => {
    document.title =
      pendingCount > 0
        ? `ShopFlow (${pendingCount} pending)`
        : "ShopFlow – Smart Shopping & Task Manager";
  }, [pendingCount]);

  const handleAddToList = (product) => {
    setShoppingList((prevList) => {
      const existingItem = prevList.find((item) => item.id === product.id);
      if (existingItem) {
        return prevList.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prevList,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: 1,
          purchased: false
        }
      ];
    });
  };

  const handleIncreaseQty = (productId) => {
    setShoppingList((prevList) =>
      prevList.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleDecreaseQty = (productId) => {
    setShoppingList((prevList) =>
      prevList.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleTogglePurchased = (productId) => {
    setShoppingList((prevList) =>
      prevList.map((item) =>
        item.id === productId
          ? { ...item, purchased: !item.purchased }
          : item
      )
    );
  };

  const handleDeleteItem = (productId) => {
    setShoppingList((prevList) =>
      prevList.filter((item) => item.id !== productId)
    );
  };

  const handleClearPurchased = () => {
    setShoppingList((prevList) =>
      prevList.filter((item) => !item.purchased)
    );
  };

  return (
    <div className="appShell">
      <Navbar
        shoppingListCount={shoppingList.length}
        pendingCount={pendingCount}
      />

      <main className="mainContent">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                shoppingList={shoppingList}
                onTogglePurchased={handleTogglePurchased}
              />
            }
          />
          <Route
            path="/shop"
            element={
              <Shop
                products={products}
                shoppingList={shoppingList}
                onAddToList={handleAddToList}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductDetails
                products={products}
                shoppingList={shoppingList}
                onAddToList={handleAddToList}
              />
            }
          />
          <Route
            path="/shopping-list"
            element={
              <ShoppingListPage
                shoppingList={shoppingList}
                onIncreaseQty={handleIncreaseQty}
                onDecreaseQty={handleDecreaseQty}
                onTogglePurchased={handleTogglePurchased}
                onDeleteItem={handleDeleteItem}
                onClearPurchased={handleClearPurchased}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="appFooter">
        <p>ShopFlow – Smart Shopping &amp; Task Manager • Built with React &amp; Vite</p>
      </footer>
    </div>
  );
}

export default App;
