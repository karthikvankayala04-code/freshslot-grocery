import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ProductCard } from './components/ProductCard';
import { SlotSelector } from './components/SlotSelector';
import { OrderFormModal } from './components/OrderFormModal';

const INITIAL_PRODUCTS = [
  { id: 'p1', name: 'Fresh Apples', category: 'Fruits', price: 180, unit: '1 kg', stock: 12, imageUrl: 'https://placehold.co/300x200?text=Apples' },
  { id: 'p2', name: 'Farm Milk', category: 'Dairy', price: 64, unit: '1 L', stock: 20, imageUrl: 'https://placehold.co/300x200?text=Milk' },
  { id: 'p3', name: 'Whole Wheat Bread', category: 'Bakery', price: 45, unit: '1 loaf', stock: 8, imageUrl: 'https://placehold.co/300x200?text=Bread' },
];

const INITIAL_SLOTS = [
  { id: 's1', date: '2026-12-31', timeRange: '08:00 AM - 10:00 AM', capacity: 5, booked: 2 },
  { id: 's2', date: '2026-12-31', timeRange: '10:00 AM - 12:00 PM', capacity: 5, booked: 5 },
  { id: 's3', date: '2026-12-31', timeRange: '04:00 PM - 06:00 PM', capacity: 5, booked: 1 },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleOrderSubmit = (formData) => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === selectedSlotId ? { ...slot, booked: slot.booked + 1 } : slot
      )
    );
    alert(`Order placed for ${formData.customerName}! Total: ₹${cartTotal}`);
    setCart([]);
    setSelectedSlotId(null);
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" className="logo">FreshSlot</Link>
        <div className="nav-links">
          <Link to="/">Catalog</Link>
          <Link to="/cart">Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <div className="product-grid">
                {INITIAL_PRODUCTS.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
                ))}
              </div>
            }
          />
          <Route
            path="/cart"
            element={
              <div>
                <h2>Your Cart — Total: ₹{cartTotal}</h2>
                {cart.length === 0 ? (
                  <p>Your cart is empty.</p>
                ) : (
                  <>
                    <ul>
                      {cart.map((item) => (
                        <li key={item.product.id}>
                          {item.product.name} × {item.quantity} = ₹{item.product.price * item.quantity}
                        </li>
                      ))}
                    </ul>
                    <SlotSelector
                      slots={slots}
                      selectedSlotId={selectedSlotId}
                      onSelectSlot={setSelectedSlotId}
                    />
                    <button
                      type="button"
                      disabled={!selectedSlotId}
                      onClick={() => setIsModalOpen(true)}
                    >
                      Proceed to Checkout
                    </button>
                  </>
                )}
                <OrderFormModal
                  isOpen={isModalOpen}
                  onClose={() => setIsModalOpen(false)}
                  onSubmit={handleOrderSubmit}
                />
              </div>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}