import { useEffect, useState } from 'react';
import { Nav, NavDropdown } from 'react-bootstrap';
import axios from 'axios';
import React from 'react';
import { API_ENDPOINTS } from '../../../config';

export default function HeaderCategories({ onLoadingChange }) {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubategories] = useState([]);
  const categoriesUrl = `${API_ENDPOINTS.products}/categories/`;
  const subcategoriesUrl = `${API_ENDPOINTS.products}/subcategories/`;

  useEffect(() => {
    let cancelled = false;

    async function fetchCategories() {
      try {
        const responseC = await axios.get(categoriesUrl);
        const responseS = await axios.get(subcategoriesUrl);
        if (!cancelled) {
          setCategories(responseC.data);
          setSubategories(responseS.data);
        }
      } 
      catch (error) {
        console.error('Error fetching header categories:', error);
      } 
    }

    fetchCategories();

    return () => {
      cancelled = true;
    };
  }, [onLoadingChange]);

  return (
    <Nav className="me-auto">
        <NavDropdown title="Shop" id="basic-nav-dropdown">
            <NavDropdown.Item href="/products">All Products</NavDropdown.Item>
            <NavDropdown.Item href="/products/sale">On Sale</NavDropdown.Item>
            <NavDropdown.Item href="/products/seasonal">Seasonal Items</NavDropdown.Item>
            <NavDropdown.Divider />
            {categories
            .filter((c) => c.is_header_category)
            .toSorted((a, b) =>
                a.name.localeCompare(b.name)
            )
            .map((category) => {
                const categorySubcategories = subcategories
                .filter((sub) => (sub.is_header_category && String(sub.parent) === String(category.id)))
                .toSorted((a, b) =>
                    a.name.localeCompare(b.name)
                )
                
                return (
                    <React.Fragment key={category.id}>
                        <NavDropdown.Item href={`/products?category=${encodeURIComponent(category.id)}`}>{category.name}</NavDropdown.Item>
                        {categorySubcategories.map((subcategory) => (
                            <NavDropdown.Item key={subcategory.id} href={`/products?subcategory=${encodeURIComponent(subcategory.id)}`} className="subcategory">
                                {subcategory.name}
                            </NavDropdown.Item>
                        ))}
                    </React.Fragment>
                );
            })}
        </NavDropdown>
        <NavDropdown title="Custom" id="basic-nav-dropdown">
        <NavDropdown.Item href="/custom">Create Your Own Custom Design</NavDropdown.Item>
        <NavDropdown.Item href="/contact/custom">Request a Custom Design</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Info" id="basic-nav-dropdown">
        <NavDropdown.Item href="/about">About Us</NavDropdown.Item>
        <NavDropdown.Item href="/faq">Frequently Asked Questions</NavDropdown.Item>
        <NavDropdown.Divider />
        <NavDropdown.Item href="/about/custom">Custom Order Policy</NavDropdown.Item>
        <NavDropdown.Item href="/about/shipping">Shipping Policy</NavDropdown.Item>
        <NavDropdown.Item href="/about/returns">Return Policy</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Contact" id="basic-nav-dropdown">
        <NavDropdown.Item href="/contact">Contact Us</NavDropdown.Item>
        <NavDropdown.Item href="/contact/custom">Request Custom Design</NavDropdown.Item>
        <NavDropdown.Divider />
        <NavDropdown.Item href="/faq">Frequently Asked Questions</NavDropdown.Item>
        </NavDropdown>
        <Nav.Link href="/reviews">Reviews</Nav.Link>
        <Nav.Link href="https://www.etsy.com/shop/ARTichokeCrafts" target="_blank">Etsy</Nav.Link>
    </Nav>
  );
}