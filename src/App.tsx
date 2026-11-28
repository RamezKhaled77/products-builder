import ProductCard from "./components/ProductCard";

function App() {
  return (
    <>
      <div className=":grid-cols-2 m-4 grid grid-cols-1 gap-4 border-4 border-red-700 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </>
  );
}

export default App;
