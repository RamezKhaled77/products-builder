import { useState } from "react";
import ProductCard from "./components/ProductCard";
import Modal from "./components/ui/Modal";
import { formInputsList, productList } from "./data";
import type { Product } from "./types";
import Button from "./components/ui/Button";
import { LabelInputGroup } from "./components/ui/LabelInputGroup";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  function open() {
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
  }

  return (
    <main className="container mx-auto">
      <div className="grid grid-cols-1 gap-4 py-12 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productList.map((product: Product) => {
          return <ProductCard {...product} key={product.id} />;
        })}
      </div>
      <div className="m-10 border-2">
        <Button width="w-fit" handleClick={open}>
          Add Product
        </Button>
        <Modal isOpen={isOpen} close={close} title="Add product">
          {formInputsList.map((input) => (
            <LabelInputGroup {...input} />
          ))}

          <div className="flex items-center space-x-3 pt-6">
            <Button variant="save" handleClick={() => {}}>
              Submit
            </Button>
            <Button variant="cancel" handleClick={() => {}}>
              Cancel
            </Button>
          </div>
        </Modal>
      </div>
    </main>
  );
}

export default App;
