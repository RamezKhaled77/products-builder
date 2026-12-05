import type { Product } from "../types";
import Button from "./ui/Button";

const ProductCard = ({
  title,
  description,
  price,
  category,
  imageURL,
  colors,
  onEditClick = () => {},
  onDeleteClick = () => {},
}: Product) => {
  const handleClick = () => {
    onEditClick();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col rounded-lg border border-gray-200 p-2 shadow-sm md:max-w-lg">
      <img
        src={imageURL}
        alt="product placeholder"
        className="h-48 rounded-lg"
      />
      <div className="px-1">
        <div className="pt-2">
          <h3 className="mb-2 line-clamp-1 pt-2 text-2xl font-medium text-zinc-800">
            {title}
          </h3>
          <p className="text-md line-clamp-2 tracking-tight text-zinc-500">
            {description}
          </p>
        </div>
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center -space-x-1.5">
            {colors &&
              colors.map((color) => (
                <span
                  key={color}
                  className={`h-5 w-5 cursor-pointer rounded-full border-2 border-white shadow-sm`}
                  style={{ backgroundColor: color }}
                ></span>
              ))}
          </div>
          <h5 className="text-sm tracking-tight text-zinc-600">{category}</h5>
        </div>
        <span className="text-2xl font-medium">${price}</span>
        <div className="flex items-center justify-between space-x-2 py-2">
          <Button handleClick={handleClick} variant="edit">
            Edit
          </Button>
          <Button handleClick={onDeleteClick} variant="delete">
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
