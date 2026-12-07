import ProductList from "../components/ProductList/ProductList";

function Shop({ products, shoppingList, onAddToList }) {
  return (
    <div className="pageSection">
      <div className="pageHeader">
        <h1>Browse Products</h1>
        <p>
          Explore our catalog and add items directly to your integrated shopping task
          list.
        </p>
      </div>
      <ProductList
        products={products}
        shoppingList={shoppingList}
        onAddToList={onAddToList}
      />
    </div>
  );
}

export default Shop;
