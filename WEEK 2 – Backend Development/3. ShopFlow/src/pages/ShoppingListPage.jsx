import ShoppingList from "../components/ShoppingList/ShoppingList";

function ShoppingListPage({
  shoppingList,
  onIncreaseQty,
  onDecreaseQty,
  onTogglePurchased,
  onDeleteItem,
  onClearPurchased
}) {
  return (
    <div className="pageSection">
      <div className="pageHeader">
        <h1>Shopping List &amp; Tasks</h1>
        <p>
          Adjust quantities, check off purchased products, or remove items. All updates
          sync automatically with your Dashboard.
        </p>
      </div>
      <ShoppingList
        shoppingList={shoppingList}
        onIncreaseQty={onIncreaseQty}
        onDecreaseQty={onDecreaseQty}
        onTogglePurchased={onTogglePurchased}
        onDeleteItem={onDeleteItem}
        onClearPurchased={onClearPurchased}
      />
    </div>
  );
}

export default ShoppingListPage;
