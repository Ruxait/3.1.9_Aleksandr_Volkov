import { useState, ChangeEvent, memo, useMemo, useTransition } from 'react';
import { generateProducts, filterProducts } from './utils.ts';
import { ProductList } from './ProductList';
import './App.css';

export const App = memo(() => {
  const [filterTerm, setFilterTerm] = useState('');
  const [displayTerm, setDisplayTerm] = useState('');
  const [isPending, startTransition] = useTransition();

  const dummyProducts = useMemo(() => generateProducts(), []);
  const filteredProducts = useMemo(
    () => filterProducts(displayTerm, dummyProducts),
    [displayTerm, dummyProducts]
  );

  const updateFilterHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setFilterTerm(value);
    startTransition(() => {
      setDisplayTerm(value);
    });
  };

  return (
    <>
      <input
        className="input"
        type="text"
        value={filterTerm}
        onChange={updateFilterHandler}
      />
      {isPending ? (
        <div>Loading...</div>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </>
  );
});
