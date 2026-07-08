export async function fetchProducts() {
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) {
    throw new Error("Sorry! ,Failed to fetch products");
  }

  return response.json();
}

export async function addToCart(product) {
 

  await new Promise((resolve) => setTimeout(resolve, 1000));

  return product;
}