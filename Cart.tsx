import { useCart } from '../context/CartContext';

const WHATSAPP_NUMBER = '2348000000000';

function formatPrice(price: number) {
  return '₦' + price.toLocaleString();
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart, addToRecentlyOrdered } = useCart();

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) return;
    
    let msg = '🍽 *New Order from Kitchen Fingers Website*\n\n';
    cart.forEach((item) => {
      msg += `• ${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}\n`;
      if (item.specialInstructions) {
        msg += `  📝 Note: ${item.specialInstructions}\n`;
      }
    });
    msg += `\n*Total: ${formatPrice(cartTotal)}*\n`;
    msg += '\n📍 Please deliver to: [Your address in Kaduna]\n';
    msg += '📞 Phone: [Your phone number]\n';
    msg += '\nThank you! 🙏';
    
    // Save to recently ordered
    addToRecentlyOrdered(cart);
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      
      <div
        className={`cart-panel fixed top-0 right-0 h-full w-full sm:w-[420px] bg-dark-800 z-50 flex flex-col shadow-2xl ${
          isOpen ? 'open' : ''
        }`}
      >
        {/* Cart header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <h3 className="font-heading text-xl font-bold text-cream">
            <i className="fa-solid fa-shopping-bag text-amber mr-2" />
            Your Order
            {cart.length > 0 && (
              <span className="text-white/40 text-sm font-body ml-2">
                ({cart.reduce((sum, c) => sum + c.quantity, 0)} items)
              </span>
            )}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <i className="fa-solid fa-basket-shopping text-white/10 text-5xl mb-4 block" />
              <p className="font-body text-white/30 text-sm">Your cart is empty</p>
              <button
                onClick={onClose}
                className="mt-4 text-amber text-sm font-medium hover:underline"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-dark-700 rounded-xl p-4 border border-white/5"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1 pr-2">
                    <h4 className="font-body text-cream text-sm font-medium">{item.name}</h4>
                    {item.spicy && (
                      <span className="text-red-400 text-xs">
                        {'🌶️'.repeat(item.spicy)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-white/20 hover:text-red-400 transition-colors text-xs flex-shrink-0"
                  >
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>
                
                {item.specialInstructions && (
                  <p className="text-white/30 text-xs mb-2 italic">
                    📝 {item.specialInstructions}
                  </p>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 text-xs transition-colors"
                    >
                      <i className="fa-solid fa-minus" />
                    </button>
                    <span className="font-body text-cream text-sm font-medium w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 rounded-full bg-amber/20 hover:bg-amber/30 flex items-center justify-center text-amber text-xs transition-colors"
                    >
                      <i className="fa-solid fa-plus" />
                    </button>
                  </div>
                  <span className="font-heading text-amber font-bold text-sm">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-white/5 space-y-4 bg-dark-700">
            {/* Minimum order notice */}
            {cartTotal < 2500 && (
              <div className="bg-amber/10 rounded-lg p-3 text-center">
                <p className="font-body text-amber text-xs">
                  <i className="fa-solid fa-info-circle mr-1" />
                  Add {formatPrice(2500 - cartTotal)} more for delivery (min. ₦2,500)
                </p>
              </div>
            )}
            
            {/* Estimated delivery */}
            <div className="flex items-center justify-center gap-2 text-white/40 text-xs">
              <i className="fa-solid fa-clock" />
              <span>Estimated delivery: 30-45 minutes</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <span className="font-body text-white/50 text-sm">Total</span>
                <button
                  onClick={clearCart}
                  className="block text-red-400/60 hover:text-red-400 text-xs mt-1 transition-colors"
                >
                  Clear cart
                </button>
              </div>
              <span className="font-heading text-2xl font-bold text-amber">
                {formatPrice(cartTotal)}
              </span>
            </div>
            
            <button
              onClick={sendWhatsAppOrder}
              className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-base shadow-lg shadow-green-600/20"
            >
              <i className="fa-brands fa-whatsapp text-lg" />
              Send Order via WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}
