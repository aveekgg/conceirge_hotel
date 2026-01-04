import React, { useState, useEffect } from 'react';
import { Cart } from '../types';
import { cartService } from '../services/cartService';
import './HamburgerMenu.css';

interface HamburgerMenuProps {
  cart: Cart;
  onCartClick?: () => void;
  onAddressClick?: () => void;
  onWishlistClick?: () => void;
}

export const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  cart,
  onCartClick,
  onAddressClick,
  onWishlistClick
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(cart.itemCount);
  const [showCartAnimation, setShowCartAnimation] = useState(false);
  const [showAddressAnimation, setShowAddressAnimation] = useState(false);

  // Listen for cart changes to update count
  useEffect(() => {
    const unsubscribe = cartService.subscribe((updatedCart: Cart) => {
      setCartCount(updatedCart.itemCount);
    });

    return unsubscribe;
  }, []);

  // Animation trigger functions
  const triggerCartAnimation = () => {
    setShowCartAnimation(true);
    setTimeout(() => setShowCartAnimation(false), 1000);
  };

  const triggerAddressAnimation = () => {
    setShowAddressAnimation(true);
    setTimeout(() => setShowAddressAnimation(false), 1000);
  };

  // Expose animation triggers to parent
  useEffect(() => {
    (window as any).triggerCartAnimation = triggerCartAnimation;
    (window as any).triggerAddressAnimation = triggerAddressAnimation;
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleCartClick = () => {
    onCartClick?.();
    setIsOpen(false);
  };

  const handleAddressClick = () => {
    onAddressClick?.();
    setIsOpen(false);
  };

  const handleWishlistClick = () => {
    onWishlistClick?.();
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button className="hamburger-button" onClick={toggleMenu} title="Menu">
        <div className={`hamburger-icon ${isOpen ? 'open' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        {/* Cart count badge */}
        {cartCount > 0 && (
          <div className={`cart-badge ${showCartAnimation ? 'animate' : ''}`}>
            {cartCount}
          </div>
        )}
      </button>

      {/* Overlay */}
      {isOpen && <div className="menu-overlay" onClick={() => setIsOpen(false)} />}

      {/* Menu Panel */}
      <div className={`hamburger-menu ${isOpen ? 'open' : ''}`}>
        <div className="menu-header">
          <h3>Menu</h3>
        </div>

        <div className="menu-items">
          {/* Cart Item */}
          <button
            className={`menu-item ${showCartAnimation ? 'highlight' : ''}`}
            onClick={handleCartClick}
          >
            <div className="menu-item-icon">
              �️
              {cartCount > 0 && (
                <span className="item-count">{cartCount}</span>
              )}
            </div>
            <div className="menu-item-content">
              <div className="menu-item-title">My Bookings</div>
              <div className="menu-item-subtitle">
                {cartCount > 0 ? `${cartCount} reservation${cartCount > 1 ? 's' : ''}` : 'No bookings'}
              </div>
            </div>
          </button>

          {/* Guest Profile Item */}
          <button
            className={`menu-item ${showAddressAnimation ? 'highlight' : ''}`}
            onClick={handleAddressClick}
          >
            <div className="menu-item-icon">�</div>
            <div className="menu-item-content">
              <div className="menu-item-title">Guest Profile</div>
              <div className="menu-item-subtitle">Preferences & details</div>
            </div>
          </button>

          {/* Favorites Item */}
          <button className="menu-item" onClick={handleWishlistClick}>
            <div className="menu-item-icon">⭐</div>
            <div className="menu-item-content">
              <div className="menu-item-title">Favorites</div>
              <div className="menu-item-subtitle">Saved experiences</div>
            </div>
          </button>

          {/* Reservation History */}
          <button className="menu-item">
            <div className="menu-item-icon">�</div>
            <div className="menu-item-content">
              <div className="menu-item-title">Reservation History</div>
              <div className="menu-item-subtitle">Past stays & bookings</div>
            </div>
          </button>

          {/* InnerCircle Rewards */}
          <button className="menu-item">
            <div className="menu-item-icon">💎</div>
            <div className="menu-item-content">
              <div className="menu-item-title">Taj InnerCircle</div>
              <div className="menu-item-subtitle">Rewards & benefits</div>
            </div>
          </button>

          {/* Special Requests */}
          <button className="menu-item">
            <div className="menu-item-icon">🎁</div>
            <div className="menu-item-content">
              <div className="menu-item-title">Special Requests</div>
              <div className="menu-item-subtitle">Celebrations & occasions</div>
            </div>
          </button>

          {/* Concierge Services */}
          <button className="menu-item">
            <div className="menu-item-icon">🔔</div>
            <div className="menu-item-content">
              <div className="menu-item-title">Concierge Services</div>
              <div className="menu-item-subtitle">24/7 assistance</div>
            </div>
          </button>
        </div>
      </div>
    </>
  );
};