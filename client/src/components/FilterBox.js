import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Form, Button } from 'react-bootstrap';

const FilterBox = ({
  priceRange,
  setPriceRange,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  ratingFilter,
  setRatingFilter,
}) => {
  const [tempPriceRange, setTempPriceRange] = useState(priceRange);
  
  // Get products list from state to extract categories and brands
  const productList = useSelector((state) => state.productList);
  const { products } = productList;
  
  // Extract unique categories and brands from products
  const categories = products
    ? [...new Set(products.map((product) => product.category))]
    : [];
  
  const brands = products
    ? [...new Set(products.map((product) => product.brand))]
    : [];

  const handlePriceInputChange = (e) => {
    const { name, value } = e.target;
    setTempPriceRange({
      ...tempPriceRange,
      [name]: value,
    });
  };

  const handleFilterApply = () => {
    setPriceRange(tempPriceRange);
  };

  const handleClearFilters = () => {
    setPriceRange({ min: '', max: '' });
    setTempPriceRange({ min: '', max: '' });
    setSelectedCategory('');
    setSelectedBrand('');
    setRatingFilter(0);
  };

  return (
    <div className="filter-box p-3 border rounded mb-4">
      <h4>Filter Products</h4>
      
      <Form.Group className="mb-3">
        <Form.Label>Category</Form.Label>
        <Form.Select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Brand</Form.Label>
        <Form.Select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Price Range</Form.Label>
        <div className="d-flex">
          <Form.Control
            type="number"
            placeholder="Min"
            name="min"
            value={tempPriceRange.min}
            onChange={handlePriceInputChange}
            className="me-2"
          />
          <Form.Control
            type="number"
            placeholder="Max"
            name="max"
            value={tempPriceRange.max}
            onChange={handlePriceInputChange}
          />
        </div>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Min Rating: {ratingFilter} ★</Form.Label>
        <Form.Range
          min={0}
          max={5}
          step={1}
          value={ratingFilter}
          onChange={(e) => setRatingFilter(Number(e.target.value))}
        />
      </Form.Group>

      <div className="d-grid gap-2">
        <Button variant="primary" onClick={handleFilterApply}>
          Apply Filters
        </Button>
        <Button variant="outline-secondary" onClick={handleClearFilters}>
          Clear Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterBox;
