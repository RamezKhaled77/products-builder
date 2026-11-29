import ProductCard from "./components/ProductCard";
import { productList } from "./data";
import type { Product } from "./types";

function App() {
  return (
    <main className="container mx-auto">
      <div className="grid grid-cols-1 gap-4 py-12 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productList.map((product: Product) => {
          return <ProductCard {...product} key={product.id} />;
        })}
      </div>
    </main>
  );
}

export default App;
