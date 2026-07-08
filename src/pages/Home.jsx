import { useState, useMemo, useCallback, lazy, Suspense } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";

import Header from "../components/Header";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import useProductFilters from "../hooks/useProductFilters";
import { fetchProducts } from "../services/api";

const CheckoutModal = lazy(() =>
  import("../components/CheckoutModal")
);

function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const { search, setSearch, sort, setSort } =
    useProductFilters();

  const { data, isPending, isError } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 300000,
  });

  const mutation = useMutation({
    mutationFn: async () => {
      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      return true;
    },

    onMutate: () => {
      setCartCount((prev) => prev + 1);
    },

    onError: () => {
      setCartCount((prev) => prev - 1);
    },
  });

  const addToCart = useCallback(() => {
    mutation.mutate();
  }, [mutation]);

  const filteredProducts = useMemo(() => {
    if (!data) return [];

    let items = data.products.filter((item) =>
      item.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (sort === "low") {
      items.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      items.sort((a, b) => b.price - a.price);
    }

    return items;
  }, [data, search, sort]);

  if (isPending) return <Loader />;

  if (isError) {
    return <h2>Something went wrong.</h2>;
  }

  return (
    <>
      <Header cartCount={cartCount} />

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">Sort By</option>

          <option value="low">
            Price Low → High
          </option>

          <option value="high">
            Price High → Low
          </option>
        </select>

        <button
          onClick={() => setShowModal(true)}
          className="proceed-checkout"
        >
          Proceed to Checkout
        </button>
      </div>

      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

      {showModal && (
        <Suspense fallback={<Loader />}>
          <CheckoutModal
            close={() => setShowModal(false)}
          />
        </Suspense>
      )}
    </>
  );
}

export default Home;