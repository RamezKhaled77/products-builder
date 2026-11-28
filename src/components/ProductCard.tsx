import Button from "./ui/Button";

const ProductCard = () => {
  const editProduct = () => {
    console.log("PRODUCT HAS BEEN EDITED");
  };

  return (
    <div className="flex flex-col rounded-lg border border-gray-200 p-2">
      <img
        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        alt="product placeholder"
        className="rounded-lg"
      />
      <div className="px-1">
        <div className="pt-2">
          <h3 className="pb-2 text-2xl font-medium text-zinc-800">
            Product Title
          </h3>
          <p className="text-md tracking-tight text-zinc-500">
            This is a product description that describe the product details
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 py-4">
            <span className="h-5 w-5 cursor-pointer rounded-full bg-indigo-600"></span>
            <span className="h-5 w-5 cursor-pointer rounded-full bg-amber-600"></span>
            <span className="h-5 w-5 cursor-pointer rounded-full bg-fuchsia-600"></span>
          </div>
          <h5 className="text-sm tracking-tight">Category</h5>
        </div>
        <span className="text-2xl font-medium">$500,00</span>
        <div className="flex items-center justify-between space-x-2 py-2">
          <Button handleClick={editProduct} variant="edit">
            Edit
          </Button>
          <Button handleClick={editProduct} variant="delete">
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
