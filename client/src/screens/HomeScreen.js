import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Form } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import Product from '../components/Product';
import Message from '../components/Message';
import Loader from '../components/Loader';
import ProductCarousel from '../components/ProductCarousel';
import FilterBox from '../components/FilterBox';
import { listProducts } from '../actions/productActions';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState('newest');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);

  const productList = useSelector((state) => state.productList);
  const { loading, error, products, pages } = productList;

  const keyword = new URLSearchParams(location.search).get('keyword') || '';

  useEffect(() => {
    let sort = {};
    switch (sortOption) {
      case 'price_low':
        sort = { sortBy: 'price', order: 'asc' };
        break;
      case 'price_high':
        sort = { sortBy: 'price', order: 'desc' };
        break;
      case 'rating':
        sort = { sortBy: 'rating', order: 'desc' };
        break;
      default:
        sort = { sortBy: 'createdAt', order: 'desc' };
    }

    dispatch(
      listProducts(
        keyword,
        currentPage,
        selectedCategory,
        priceRange.min,
        priceRange.max,
        ratingFilter,
        selectedBrand,
        sort.sortBy,
        sort.order
      )
    );
  }, [
    dispatch,
    keyword,
    currentPage,
    sortOption,
    selectedCategory,
    priceRange,
    ratingFilter,
    selectedBrand,
  ]);

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  return (
    <>
      {!keyword && <ProductCarousel />}

      <h1>Latest Products</h1>

      <Row>
        <Col md={3}>
          <FilterBox
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            ratingFilter={ratingFilter}
            setRatingFilter={setRatingFilter}
          />
        </Col>
        <Col md={9}>
          <Row className="mb-3 align-items-center">
            <Col md={6}>
              {!loading && !error && (
                <p>
                  Showing {products.length} of {pages * 10} products
                </p>
              )}
            </Col>
            <Col md={6} className="text-end">
              <Form.Group controlId="sortSelect">
                <Form.Select value={sortOption} onChange={handleSortChange}>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          {loading ? (
            <Loader />
          ) : error ? (
            <Message variant="danger">{error}</Message>
          ) : products.length === 0 ? (
            <Message>No products found</Message>
          ) : (
            <>
              <Row>
                {products.map((product) => (
                  <Col key={product._id} sm={12} md={6} lg={4} xl={4}>
                    <Product product={product} />
                  </Col>
                ))}
              </Row>
              {/* Pagination component would go here */}
            </>
          )}
        </Col>
      </Row>
    </>
  );
};

export default HomeScreen;
