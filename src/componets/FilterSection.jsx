import React from 'react';

const FilterSection = ({ onCategoryChange, onSearchChange, currentCategory }) => {
  const categories = [
    { key: 'all', label: 'All Products' },
    { key: "men's clothing", label: "Men's Clothing" },
    { key: 'jewelery', label: 'Jewelery' },
    { key: 'electronics', label: 'Electronics' },
    { key: "women's clothing", label: "Women's Clothing" }
  ];

  return (
    <div className="filter-section">
      <h2>Filter by Category:</h2>
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category.key}
            className={`category-btn ${currentCategory === category.key ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.key)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="search-box">
        <i className="fas fa-search"></i>
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default FilterSection;