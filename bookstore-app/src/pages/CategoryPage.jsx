import React from 'react';
import { Link } from 'react-router-dom';
const CategoryPage = () => {
  return (
    <div>
      <h1>Welcome to Category</h1>
      <Link to="/Category" >Category</Link>
      <Link to="/Category" className="view-all-link"></Link>
    </div>
  );
};

export default CategoryPage;
