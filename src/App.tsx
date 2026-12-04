import { useState, type ChangeEvent, type FormEvent } from "react";
import ProductCard from "./components/ProductCard";
import Modal from "./components/ui/Modal";
import { colors, formInputsList, productList } from "./data";
import type { Product } from "./types";
import Button from "./components/ui/Button";
import { LabelInputGroup } from "./components/ui/LabelInputGroup";
import { productSchema } from "./validation";
import { type ProductSchemaProps } from "./types";
import { CircleColor } from "./components/ui/CircleColor";

const defaultProduct = {
  title: "",
  description: "",
  imageURL: "",
  price: "",
  colors: [],
  category: "",
};

function App() {
  //**SECTION - States
  const [product, setProduct] = useState<Product>(defaultProduct);

  const [isOpen, setIsOpen] = useState(false);
  const [tempColors, setTempColors] = useState<string[]>([]);
  console.log(tempColors);

  const [errors, setErrors] = useState<ProductSchemaProps>({
    title: "",
    description: "",
    imageURL: "",
    price: "",
  });
  //**SECTION - Handlers

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const handleColorClick = (color: string) => {
    if (tempColors.includes(color)) {
      setTempColors((prevColors) => prevColors.filter((c) => c !== color));
    } else {
      setTempColors((prevColors) => [...prevColors, color]);
    }
  };

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;

    const updatedProduct = {
      ...product,
      [name]: value,
    };

    setProduct(updatedProduct);

    const validationErrors = productSchema(updatedProduct);

    setErrors((prev) => ({
      ...prev,
      [name]: validationErrors[name as keyof ProductSchemaProps] ?? "",
    }));
  };
  const handleCancel = () => {
    setProduct(defaultProduct);
    setErrors({
      title: "",
      description: "",
      imageURL: "",
      price: "",
    });
    close();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = productSchema(product);

    const hasErrors = Object.values(errors).some((error) => error !== "");

    console.log(hasErrors);

    if (hasErrors) {
      setErrors(productSchema(product));
      console.log("Form has errors:", errors);
      return;
    }

    console.log("Form submitted successfully:", product);
  };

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
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            {formInputsList.map((input) => (
              <LabelInputGroup
                key={input.id}
                value={product[input.name]}
                onchange={handleChangeInput}
                errors={errors}
                {...input}
              />
            ))}

            <div className="flex flex-wrap items-center space-x-1">
              {colors.map((color) => (
                <CircleColor
                  key={color}
                  color={color}
                  onClick={() => handleColorClick(color)}
                />
              ))}
            </div>
            {tempColors.length > 0 && (
              <div className="flex flex-wrap items-center space-x-1">
                {tempColors.map((color) => (
                  <span
                    className="rounded-md p-1 text-xs font-medium text-white shadow-sm text-shadow-md"
                    key={color}
                    style={{ backgroundColor: color }}
                  >
                    {color}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center space-x-3 pt-6">
              <Button variant="save">Submit</Button>
              <Button variant="cancel" handleClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </main>
  );
}

export default App;
