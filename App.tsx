
import React, { useState, useCallback } from 'react';
import { CartProvider } from './context/CartContext';
import { View, Product, ToastNotification, ToastType, Order } from './types';
import { AppContext } from './context/AppContext';

import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { OrderSuccess } from './components/OrderSuccess';
import { StoreLocator } from './components/StoreLocator';
import { Wishlist } from './components/Wishlist';
import { Login } from './components/Login';
import { Profile } from './components/Profile';
import { AddProduct } from './components/AddProduct';
import { SellerDashboard } from './components/SellerDashboard';
import { ProjectPlanner } from './components/ProjectPlanner';
import { ChatAssistant } from './components/ChatAssistant';
import { Icon } from './components/Icon';
import { VisualSearchModal } from './components/VisualSearchModal';
import { ToastContainer } from './components/Toast';
import { OrderSupportChat } from './components/OrderSupportChat';
import { BottomNav } from './components/BottomNav';


const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Modal states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [isSupportChatOpen, setIsSupportChatOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Toast state
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const handleNavigate = useCallback((targetView: View, product?: Product) => {
    if (product) {
      setSelectedProduct(product);
    }
    setView(targetView);
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    handleNavigate('profile');
  };

  const openSupportChat = (order: Order) => {
    setSelectedOrder(order);
    setIsSupportChatOpen(true);
  };
  
  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const newToast: ToastNotification = {
      id: Date.now(),
      message,
      type,
    };
    setToasts(prevToasts => [...prevToasts, newToast]);
  }, []);

  const removeToast = (id: number) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };
  
  const appContextValue = { onNavigate: handleNavigate, showToast };

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Home />;
      case 'products':
        return <ProductList />;
      case 'productDetail':
        return selectedProduct ? <ProductDetail product={selectedProduct} /> : <ProductList />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'orderSuccess':
        return <OrderSuccess />;
      case 'stores':
        return <StoreLocator />;
      case 'wishlist':
        return <Wishlist />;
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'profile':
        return <Profile onOpenSupportChat={openSupportChat} />;
       case 'addProduct':
        return <AddProduct />;
      case 'sellerDashboard':
        return <SellerDashboard />;
      case 'projectPlanner':
        return <ProjectPlanner />;
      default:
        return <Home />;
    }
  };

  return (
    <CartProvider>
      <AppContext.Provider value={appContextValue}>
        <div className="flex flex-col min-h-screen">
          <Header 
              isLoggedIn={isLoggedIn}
              onOpenVisualSearch={() => setIsVisualSearchOpen(true)}
          />
          <main className="flex-grow pb-16 md:pb-0">
            {renderView()}
          </main>
          <Footer />
          
          {/* Floating Action Button for Chat */}
          <button
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-20 right-6 bg-sky-500 text-white rounded-full p-4 shadow-lg hover:bg-sky-600 transition-transform hover:scale-110 z-40"
            aria-label="Open AI Assistant"
          >
            <Icon name="sparkles" className="w-6 h-6" />
          </button>
          
          {/* Modals and Toasts */}
          <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
          <VisualSearchModal 
              isOpen={isVisualSearchOpen}
              onClose={() => setIsVisualSearchOpen(false)}
          />
          <OrderSupportChat 
            isOpen={isSupportChatOpen}
            onClose={() => setIsSupportChatOpen(false)}
            order={selectedOrder}
          />
          <ToastContainer toasts={toasts} onDismiss={removeToast} />
          <BottomNav currentView={view} isLoggedIn={isLoggedIn} />
        </div>
      </AppContext.Provider>
    </CartProvider>
  );
};

export default App;
