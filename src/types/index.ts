export type ProductNameTypes = "title" | "description" | "imageURL" | "price";

export interface Product {
  id?: string;
  title: string;
  description: string;
  imageURL: string;
  price: string;
  colors: string[];
  category: string;
  onEditClick?: () => void;
  onDeleteClick?: () => void;
}

export interface FormInput {
  id: string;
  name: ProductNameTypes;
  label: string;
  type: string;
}

export interface Category {
  id: string;
  name: string;
  imageURL: string;
}

export interface ProductSchemaProps {
  title: string;
  description: string;
  imageURL: string;
  price: string;
}
