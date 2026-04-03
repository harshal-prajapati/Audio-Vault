import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // 1. Helper to get the current key (moved outside to stay consistent)
  const getCartKey = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        return `cart_${user._id || user.id}`;
      } catch (e) {
        return 'guest_cart';
      }
    }
    return 'guest_cart';
  };

  // 2. Initialize state DIRECTLY from LocalStorage (Prevents the empty array overwrite)
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem(getCartKey());
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 3. Persist to LocalStorage
  useEffect(() => {
    localStorage.setItem(getCartKey(), JSON.stringify(cartItems));
  }, [cartItems]);

  // 4. Force a refresh when logging in/out
  const refreshCartForUser = () => {
    const savedCart = localStorage.getItem(getCartKey());
    setCartItems(savedCart ? JSON.parse(savedCart) : []);
  };

  // 5. Renamed to addToCart to match your working UI components
  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const exist = prev.find((item) => item._id === product._id);
      if (exist) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  const updateQty = (id, newQty) => {
    if (newQty < 1) return removeItem(id);
    setCartItems((prev) =>
      prev.map((item) => (item._id === id ? { ...item, qty: newQty } : item))
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem(getCartKey());
  };

  return (
    <CartContext.Provider 
      value={{ cartItems, addToCart, updateQty, removeItem, clearCart, refreshCartForUser }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);





















// import React, { createContext, useContext, useState, useEffect } from 'react';

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   // Initialize from LocalStorage so data isn't lost on refresh
//   const [cartItems, setCartItems] = useState(() => {
//     const savedCart = localStorage.getItem('vault_cart');
//     return savedCart ? JSON.parse(savedCart) : [];
//   });

//   // Persist to LocalStorage whenever cart changes
//   useEffect(() => {
//     localStorage.setItem('vault_cart', JSON.stringify(cartItems));
//   }, [cartItems]);

//   const addToCart = (product) => {
//     setCartItems((prev) => {
//       // Use _id to match your MongoDB data
//       const existing = prev.find((item) => item._id === product._id);
//       if (existing) {
//         return prev.map((item) =>
//           item._id === product._id ? { ...item, qty: item.qty + 1 } : item
//         );
//       }
//       return [...prev, { ...product, qty: 1 }];
//     });
//   };

//   const updateQty = (id, newQty) => {
//     if (newQty < 1) return;
//     setCartItems((prev) =>
//       prev.map((item) => (item._id === id ? { ...item, qty: newQty } : item))
//     );
//   };

//   const removeItem = (id) => {
//     setCartItems((prev) => prev.filter((item) => item._id !== id));
//   };

//   const clearCart = () => setCartItems([]);

//   return (
//     <CartContext.Provider value={{ cartItems, addToCart, updateQty, removeItem, clearCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);


























// // import React, { createContext, useContext, useState, useEffect } from 'react';

// // const CartContext = createContext();

// // export const CartProvider = ({ children }) => {
// //   // Initialize cart from localStorage so items persist on refresh
// //   const [cartItems, setCartItems] = useState(() => {
// //     const savedCart = localStorage.getItem('cart');
// //     return savedCart ? JSON.parse(savedCart) : [];
// //   });

// //   useEffect(() => {
// //     localStorage.setItem('cart', JSON.stringify(cartItems));
// //   }, [cartItems]);

// //   const addToCart = (product) => {
// //     setCartItems((prev) => {
// //       const exists = prev.find((item) => item.id === product.id);
// //       if (exists) {
// //         return prev.map((item) =>
// //           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
// //         );
// //       }
// //       // Ensure price is a number (removes '$' and ',' if present in string)
// //       const numericPrice = typeof product.price === 'string' 
// //         ? parseFloat(product.price.replace(/[$,]/g, '')) 
// //         : product.price;

// //       return [...prev, { ...product, price: numericPrice, qty: 1 }];
// //     });
// //   };

// //   const updateQty = (id, delta) => {
// //     setCartItems((prev) =>
// //       prev.map((item) => {
// //         if (item.id === id) {
// //           const newQty = item.qty + delta;
// //           return newQty >= 1 ? { ...item, qty: newQty } : item;
// //         }
// //         return item;
// //       })
// //     );
// //   };

// //   const removeItem = (id) => {
// //     setCartItems((prev) => prev.filter((item) => item.id !== id));
// //   };

// //   const clearCart = () => setCartItems([]);

// //   return (
// //     <CartContext.Provider value={{ cartItems, addToCart, updateQty, removeItem, clearCart }}>
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // export const useCart = () => useContext(CartContext);