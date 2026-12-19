import { useEffect, useState } from 'react';
import { Nav, NavDropdown } from 'react-bootstrap';
import React from 'react';
import { Link } from "react-router-dom";
import { getCategories } from "../../../services/products/categories";
import { getSalesListings, getSeasonalListings } from "../../../services/products/listings";
import { getAllSubpages } from "../../../services/info/pages";
import './Header.css';

export default function HeaderCategories() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubategories] = useState([]);
  const [sales, setSales] = useState([]);
  const [seasonal, setSeasonal] = useState([]);
  const [subpages, setSubpages] = useState([]);

  useEffect(() => {
    let cancelled = false;

    async function loadHeaderData() {
      try {
        const [categoryData, salesData, seasonalData, subpageData] = await Promise.all([
          getCategories(),
          getSalesListings(),
          getSeasonalListings(),
          getAllSubpages()
        ]);
        if (!cancelled) {
          setCategories(categoryData.categories);
          setSubategories(categoryData.subcategories);
          setSales(salesData);
          setSeasonal(seasonalData);
          setSubpages(subpageData);
        }

      }
      catch (error) {
        console.error('Error fetching header categories:', error);
      } 
    }

    loadHeaderData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Nav className="me-auto">
        <NavDropdown title="Shop" id="basic-nav-dropdown">
            <NavDropdown.Item as={Link} to="/listings">All Products</NavDropdown.Item>
            {sales.length > 0 && (
              <NavDropdown.Item as={Link} to="/sale-listings">On Sale</NavDropdown.Item>
            )}
            {seasonal.length > 0 && (
              <NavDropdown.Item as={Link} to="/seasonal-listings">Seasonal Items</NavDropdown.Item>
            )}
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
                        <NavDropdown.Item as={Link} to={`/listings?category=${encodeURIComponent(category.id)}`}>{category.name}</NavDropdown.Item>
                        {categorySubcategories.map((subcategory) => (
                            <NavDropdown.Item className="subcategory" key={subcategory.id} href={`/listings?subcategory=${encodeURIComponent(subcategory.id)}`}>
                                {subcategory.name}
                            </NavDropdown.Item>
                        ))}
                    </React.Fragment>
                );
            })}
        </NavDropdown>
        <NavDropdown title="Info" id="basic-nav-dropdown">
          <NavDropdown.Item as={Link} to="/about">About Us</NavDropdown.Item>
          <NavDropdown.Item as={Link} to="/info">Frequently Asked Questions</NavDropdown.Item>
          <NavDropdown.Divider />
          {subpages.filter((p) => p.is_header_info).map((subpage) => {
            return (<NavDropdown.Item as={Link} to={`/info?subpage=${encodeURIComponent(subpage.id)}`}>{subpage.title}</NavDropdown.Item>);
          })}
        </NavDropdown>
        <NavDropdown title="Contact" id="basic-nav-dropdown">
          <NavDropdown.Item as={Link} to="/contact">Contact Us</NavDropdown.Item>
          <NavDropdown.Item as={Link} to="/contact/custom">Request Custom Design</NavDropdown.Item>
          <NavDropdown.Divider />
          <NavDropdown.Item as={Link} to="/info">Frequently Asked Questions</NavDropdown.Item>
          <NavDropdown.Item as={Link} to="/reviews/create">Write a Review</NavDropdown.Item>
        </NavDropdown>
        <NavDropdown title="Reviews" id="basic-nav-dropdown">
          <NavDropdown.Item as={Link} to="/reviews">All Reviews</NavDropdown.Item>
          <NavDropdown.Item as={Link} to="/reviews/create">Write a Review</NavDropdown.Item>
        </NavDropdown>
        <Nav.Link href="https://www.etsy.com/shop/ARTichokeCrafts" target="_blank">Etsy</Nav.Link>
    </Nav>
  );
}