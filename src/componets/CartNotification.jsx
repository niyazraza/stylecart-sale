import React from 'react';

const CartNotification = ({ show }) => {
  return (
    <div className={`cart-notification ${show ? 'show' : ''}`}>
      <i className="fas fa-check-circle"></i>
      <span>The product has been added to your cart!</span>
    </div>
  );
};

export default CartNotification;