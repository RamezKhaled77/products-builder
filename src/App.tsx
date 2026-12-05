import { v4 as uuid } from "uuid";

import { useState, type ChangeEvent, type FormEvent } from "react";
import ProductCard from "./components/ProductCard";
import Modal from "./components/ui/Modal";
import SelectInput from "./components/ui/SelectInput";
import { COLORS_LIST, FORM_INPUTS_LIST, PRODUCT_LIST } from "./data";
import type { Product } from "./types";
import Button from "./components/ui/Button";
import { LabelInputGroup } from "./components/ui/LabelInputGroup";
import { productSchema } from "./validation";
import { type ProductSchemaProps } from "./types";
import { CircleColor } from "./components/ui/CircleColor";

const DEFAULT_PRODUCT = {
  title: "",
  description: "",
  imageURL: "",
  price: "",
  colors: [],
  category: "",
  onEditClick: () => {},
};
const DEFAULT_ERRORS = {
  title: "",
  description: "",
  imageURL: "",
  price: "",
};

function App() {
  //**SECTION - States
  const [products, setProducts] = useState<Product[]>(PRODUCT_LIST);
  const [product, setProduct] = useState<Product>(DEFAULT_PRODUCT);

  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [tempColors, setTempColors] = useState<string[]>([]);

  const [category, setCategory] = useState<string>("");

  console.log(tempColors);

  const [errors, setErrors] = useState<ProductSchemaProps>(DEFAULT_ERRORS);

  //**SECTION - Handlers

  const open = () => setIsOpen(true);
  const close = () => {
    setProduct(DEFAULT_PRODUCT);
    setErrors(DEFAULT_ERRORS);
    setProductToEdit(null);
    setTempColors([]);
    setCategory("");
    setIsOpen(false);
  };

  const handleColorClick = (color: string) => {
    if (tempColors.includes(color)) {
      setTempColors((prevColors) => prevColors.filter((c) => c !== color));
    } else {
      setTempColors((prevColors) => [...prevColors, color]);
    }
  };

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;

    if (productToEdit) {
      setProductToEdit((prev) => ({
        ...prev!,
        [name]: value,
      }));
    } else {
      setProduct((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    const validationErrors = productSchema(productToEdit || product);

    setErrors((prev) => ({
      ...prev,
      [name]: validationErrors[name as keyof ProductSchemaProps] ?? "",
    }));
  };

  const handleDeleteProduct = (id: string | undefined) => {
    setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = productSchema(productToEdit || product);

    const hasErrors = Object.values(errors).some((error) => error !== "");

    console.log(hasErrors);

    if (hasErrors) {
      setErrors(productSchema(productToEdit || product));
      console.log("Form has errors:", errors);
      return;
    }

    const newProduct: Product = {
      ...(productToEdit || product),
      colors: tempColors,
      category: productToEdit ? productToEdit.category : category,
      id: productToEdit ? productToEdit.id : uuid(),
    };

    if (productToEdit) {
      setProducts((prevProducts) =>
        prevProducts.map((p) => (p.id === productToEdit.id ? newProduct : p)),
      );
    } else {
      setProducts((prevProducts) => [...prevProducts, newProduct]);
    }
    setProduct(DEFAULT_PRODUCT);
    setTempColors([]);
    setErrors(DEFAULT_ERRORS);
    close();
    console.log("Form submitted successfully:", newProduct);
  };

  console.log(productToEdit);

  return (
    <main className="container mx-auto">
      <div className="flex items-center justify-between px-4 py-6">
        <h3 className="text-4xl font-bold">
          Latest <span className="text-indigo-700">Products</span>
        </h3>
        <Button width="w-fit" handleClick={open}>
          Add Product
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product: Product) => {
          return (
            <ProductCard
              {...product}
              key={product.id}
              onEditClick={() => {
                setProductToEdit(product);
                setTempColors(product.colors || []);
                setCategory(product.category);
                open();
              }}
              onDeleteClick={() => handleDeleteProduct(product.id)}
            />
          );
        })}
      </div>
      <div>
        <Modal isOpen={isOpen} close={close} title="Add product">
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            {FORM_INPUTS_LIST.map((input) => (
              <LabelInputGroup
                key={input.id}
                value={
                  productToEdit
                    ? productToEdit[input.name]
                    : product[input.name]
                }
                onchange={handleChangeInput}
                errors={errors}
                {...input}
              />
            ))}

            <SelectInput
              value={productToEdit ? productToEdit.category : category}
              onChange={(e) => {
                if (productToEdit) {
                  setProductToEdit((prev) => ({
                    ...prev!,
                    category: e.target.value,
                  }));
                } else {
                  setCategory(e.target.value);
                }
              }}
            />

            <div className="flex flex-wrap items-center space-x-1">
              {COLORS_LIST.map((color) => (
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
                    className="mb-1 rounded-md p-1 text-xs font-medium text-white shadow-sm text-shadow-md"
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
              <Button variant="cancel" type="button" handleClick={close}>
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
