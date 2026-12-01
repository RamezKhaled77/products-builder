interface productSchemaProps {
  title: string;
  description: string;
  imageURL: string;
  price: string;
}

/**
 *
 * @param product {title, description, imageURL, price}
 * @returns errorsObj
 */

export const productSchema = (product: productSchemaProps) => {
  const errors: productSchemaProps = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
  };

  const validateURL = (url: string) => {
    const urlPattern = new RegExp(
      "^(https?:\\/\\/)?" + // protocol
        "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
        "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
        "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
        "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
        "(\\#[-a-z\\d_]*)?$",
      "i",
    ); // fragment locator
    return !!urlPattern.test(url);
  };

  if (
    !product.title ||
    product.title.trim() === "" ||
    product.title.length < 10 ||
    product.title.length > 80
  ) {
    errors.title =
      "Title is required and must be between 10 and 80 characters.";
  }

  if (
    !product.description ||
    product.description.trim() === "" ||
    product.description.length < 10 ||
    product.description.length > 80
  ) {
    errors.description =
      "Description is required and must be between 10 and 80 characters.";
  }

  if (!product.imageURL || !validateURL(product.imageURL)) {
    errors.imageURL = "Image URL is required and must be a valid URL.";
  }

  if (product.price.trim() === "" || isNaN(Number(product.price))) {
    errors.price = "Price is required and must be a valid number.";
  }

  return errors;
};
