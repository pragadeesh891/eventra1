import React, { useState } from 'react';
import '../styles/VendorComparison.css';

const VendorComparison = () => {
  // Mock vendor data for comparison
  const [vendors] = useState([
    {
      id: 1,
      name: 'Royal Wedding Planners',
      category: 'Wedding Planner',
      rating: 4.8,
      reviews: 124,
      price: '₹85,000',
      location: 'Mumbai',
      experience: '8 years',
      services: ['Full Planning', 'Coordination', 'Vendor Management'],
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
      featured: true
    },
    {
      id: 2,
      name: 'Elegant Events',
      category: 'Wedding Planner',
      rating: 4.6,
      reviews: 98,
      price: '₹75,000',
      location: 'Delhi',
      experience: '6 years',
      services: ['Partial Planning', 'Coordination'],
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
      featured: false
    },
    {
      id: 3,
      name: 'Blissful Beginnings',
      category: 'Wedding Planner',
      rating: 4.9,
      reviews: 156,
      price: '₹95,000',
      location: 'Bangalore',
      experience: '10 years',
      services: ['Full Planning', 'Coordination', 'Vendor Management', 'Design Consultation'],
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
      featured: true
    }
  ]);

  const [selectedVendors, setSelectedVendors] = useState([vendors[0], vendors[1]]);
  const [comparisonCriteria] = useState([
    'Price',
    'Rating',
    'Reviews',
    'Experience',
    'Services',
    'Location',
    'Featured'
  ]);

  // Function to add a vendor to comparison
  const addVendorToComparison = (vendor) => {
    if (selectedVendors.length < 4 && !selectedVendors.find(v => v.id === vendor.id)) {
      setSelectedVendors([...selectedVendors, vendor]);
    }
  };

  // Function to remove a vendor from comparison
  const removeVendorFromComparison = (vendorId) => {
    if (selectedVendors.length > 2) {
      setSelectedVendors(selectedVendors.filter(vendor => vendor.id !== vendorId));
    }
  };

  // Render star ratings
  const renderRating = (rating) => {
    return (
      <div className="rating">
        {'★'.repeat(Math.floor(rating))}
        {'☆'.repeat(5 - Math.floor(rating))}
        <span className="rating-value">({rating})</span>
      </div>
    );
  };

  return (
    <div className="vendor-comparison">
      <div className="comparison-header">
        <h2 className="comparison-title">Vendor Comparison</h2>
        <p className="comparison-subtitle">Compare wedding vendors side-by-side to make the best choice</p>
      </div>

      {/* Vendor Selection */}
      <div className="vendor-selection">
        <h3>Select Vendors to Compare</h3>
        <div className="vendor-list">
          {vendors.map(vendor => (
            <div 
              key={vendor.id} 
              className={`vendor-card ${selectedVendors.find(v => v.id === vendor.id) ? 'selected' : ''}`}
              onClick={() => {
                if (selectedVendors.find(v => v.id === vendor.id)) {
                  removeVendorFromComparison(vendor.id);
                } else {
                  addVendorToComparison(vendor);
                }
              }}
            >
              <div className="vendor-card-image">
                <img src={vendor.image} alt={vendor.name} />
              </div>
              <div className="vendor-card-content">
                <h4>{vendor.name}</h4>
                <p className="vendor-category">{vendor.category}</p>
                {renderRating(vendor.rating)}
                <p className="vendor-price">{vendor.price}</p>
              </div>
              <div className="vendor-card-actions">
                {selectedVendors.find(v => v.id === vendor.id) ? (
                  <span className="selected-badge">Selected</span>
                ) : (
                  <button className="select-btn">Select</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="comparison-table-container">
        <h3>Comparison Results</h3>
        <div className="comparison-table">
          {/* Header row with vendor names */}
          <div className="table-row header-row">
            <div className="criteria-cell">Criteria</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="vendor-header">
                  <img src={vendor.image} alt={vendor.name} />
                  <div className="vendor-info">
                    <h4>{vendor.name}</h4>
                    <p>{vendor.category}</p>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeVendorFromComparison(vendor.id)}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Price comparison */}
          <div className="table-row">
            <div className="criteria-cell">Price</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="cell-content price-content">
                  {vendor.price}
                </div>
              </div>
            ))}
          </div>

          {/* Rating comparison */}
          <div className="table-row">
            <div className="criteria-cell">Rating</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="cell-content rating-content">
                  {renderRating(vendor.rating)}
                  <span className="review-count">{vendor.reviews} reviews</span>
                </div>
              </div>
            ))}
          </div>

          {/* Experience comparison */}
          <div className="table-row">
            <div className="criteria-cell">Experience</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="cell-content">
                  {vendor.experience}
                </div>
              </div>
            ))}
          </div>

          {/* Location comparison */}
          <div className="table-row">
            <div className="criteria-cell">Location</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="cell-content">
                  {vendor.location}
                </div>
              </div>
            ))}
          </div>

          {/* Services comparison */}
          <div className="table-row">
            <div className="criteria-cell">Services</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="cell-content services-content">
                  <ul>
                    {vendor.services.map((service, index) => (
                      <li key={index}>{service}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Featured status */}
          <div className="table-row">
            <div className="criteria-cell">Featured</div>
            {selectedVendors.map(vendor => (
              <div key={vendor.id} className="vendor-cell">
                <div className="cell-content">
                  {vendor.featured ? (
                    <span className="featured-badge">Featured</span>
                  ) : (
                    <span className="not-featured">Not Featured</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="recommendation-section">
        <h3>Our Recommendation</h3>
        <div className="recommendation-card">
          <div className="recommendation-content">
            <h4>Best Overall Choice</h4>
            <p>
              Based on our analysis, <strong>Blissful Beginnings</strong> offers the best combination 
              of experience, rating, and comprehensive services for your wedding planning needs.
            </p>
            <button className="book-now-btn">Book This Vendor</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorComparison;