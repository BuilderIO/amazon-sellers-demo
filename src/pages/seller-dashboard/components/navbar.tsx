// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0
import React from 'react';
import Icon from '@cloudscape-design/components/icon';
import Input from '@cloudscape-design/components/input';
import Button from '@cloudscape-design/components/button';

export function Navbar() {
  const [searchValue, setSearchValue] = React.useState('');

  return (
    <div className="app-navbar">
      <div className="navbar-left">
        <div className="logo-container">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F07b502e3ddbb49e79c4157fc0701f05d%2F5e21de6abedc47ef946aaf8849d63707?format=webp&width=800"
            alt="Amazon Seller Central"
            className="navbar-logo"
          />
        </div>
        <div className="marketplace-selector">
          <span className="marketplace-flag">🇺🇸</span>
          <span className="marketplace-name">www.amazon.com</span>
          <span className="store-name">Spa...</span>
          <Icon name="angle-down" />
        </div>
      </div>

      <div className="navbar-center">
        <div className="nav-links">
          <a href="#" className="nav-link">Catalog</a>
          <a href="#" className="nav-link">Inventory</a>
          <a href="#" className="nav-link">Pricing</a>
          <a href="#" className="nav-link">Orders</a>
          <a href="#" className="nav-link">Advertising</a>
          <a href="#" className="nav-link">Stores</a>
          <a href="#" className="nav-link">Growth</a>
          <a href="#" className="nav-link">Reports</a>
          <a href="#" className="nav-link">Performance</a>
          <a href="#" className="nav-link">Partner Network</a>
          <a href="#" className="nav-link">B2B</a>
          <a href="#" className="nav-link">Brands</a>
          <a href="#" className="nav-link">Learn</a>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-container">
          <div className="search-icon">
            <Icon name="search" />
          </div>
          <input
            type="text"
            placeholder="Search"
            className="navbar-search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
        <div className="navbar-actions">
          <button className="icon-button">
            <Icon name="envelope" />
          </button>
          <button className="icon-button">
            <Icon name="settings" />
          </button>
          <button className="icon-button">
            <Icon name="status-info" />
          </button>
        </div>
      </div>
    </div>
  );
}
