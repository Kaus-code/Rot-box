import React, { createContext, useContext, useState } from 'react';
import { GLOVE_DATA } from '../data/productData';
import { soundManager } from '../utils/SoundController';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([
    {
      id: "rtw-apex-v1-matte-black-16oz",
      productId: GLOVE_DATA.id,
      name: GLOVE_DATA.name,
      subtitle: GLOVE_DATA.subtitle,
      price: GLOVE_DATA.price,
      colorway: GLOVE_DATA.colorways[0], // Matte Black
      size: GLOVE_DATA.sizes[2], // 16oz
      quantity: 1
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSpecModalOpen, setIsSpecModalOpen] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(false);
  
  const [activeColorway, setActiveColorway] = useState(GLOVE_DATA.colorways[0]);
  const [activeSize, setActiveSize] = useState(GLOVE_DATA.sizes[2]);
  const [activeHotspot, setActiveHotspot] = useState(null);

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // 0.10 for 10% off
  const [discountError, setDiscountError] = useState('');
  const [lastOrder, setLastOrder] = useState(null);

  const toggleSound = () => {
    const nextState = !isSoundMuted;
    setIsSoundMuted(nextState);
    soundManager.toggleSound(!nextState);
  };

  const addToCart = (color = activeColorway, size = activeSize) => {
    soundManager.playEquip();
    const itemId = `${GLOVE_DATA.id}-${color.id}-${size.id}`;

    setCartItems(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item =>
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: GLOVE_DATA.id,
          name: GLOVE_DATA.name,
          subtitle: GLOVE_DATA.subtitle,
          price: GLOVE_DATA.price,
          colorway: color,
          size: size,
          quantity: 1
        }
      ];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (itemId, delta) => {
    soundManager.playClick();
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (itemId) => {
    soundManager.playClick();
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const applyPromo = (code) => {
    soundManager.playClick();
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'WARZONE10' || cleanCode === 'ROTTWEILER10') {
      setAppliedDiscount(0.10);
      setDiscountError('');
      return true;
    } else if (cleanCode === 'PRO20') {
      setAppliedDiscount(0.20);
      setDiscountError('');
      return true;
    } else {
      setDiscountError('INVALID TACTICAL CODE. TRY "WARZONE10"');
      return false;
    }
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = subtotal * appliedDiscount;
  const shippingFee = subtotal >= 80 ? 0 : 4.99; // Free UK Express shipping for orders £80+
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const completeOrder = (customerDetails) => {
    soundManager.playSuccess();
    const orderId = `RTW-${Math.floor(1000 + Math.random() * 9000)}-UK`;
    const orderData = {
      orderId,
      date: new Date().toISOString(),
      items: [...cartItems],
      subtotal,
      discountAmount,
      shippingFee,
      grandTotal,
      customerDetails
    };
    setLastOrder(orderData);
    setCartItems([]);
    setIsCheckoutOpen(false);
    return orderData;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isSpecModalOpen,
        setIsSpecModalOpen,
        isSoundMuted,
        toggleSound,
        activeColorway,
        setActiveColorway,
        activeSize,
        setActiveSize,
        activeHotspot,
        setActiveHotspot,
        addToCart,
        updateQuantity,
        removeFromCart,
        promoCode,
        setPromoCode,
        applyPromo,
        appliedDiscount,
        discountError,
        subtotal,
        discountAmount,
        shippingFee,
        grandTotal,
        completeOrder,
        lastOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
