import React, { useState, useEffect } from 'react';
import axios from 'axios'; 

export function Tip() {
  const [products, setProducts] = useState([]);      
  const [categories, setCategories] = useState([]); 
  const [filtered, setFiltered] = useState([]);       
  const [searchText, setSearchText] = useState('');   
  const [selectedCategory, setSelectedCategory] = useState(null); 
  const [cart, setCart] = useState([]);             
  const [orders, setOrders] = useState([]);          
  const [amazonProducts, setAmazonProducts] = useState([]);
  const [walmartProducts, setWalmartProducts] = useState([]);
  const [wishlists, setWishlists] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [serverOrders, setServerOrders] = useState([]);
  const [carts, setCarts] = useState([]);
  const [payments, setPayments] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [todos, setTodos] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('standard'); 
  const [activeCoupon, setActiveCoupon] = useState(null);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/products")
      .then((res) => res.json())
      .then((json) => {
        const data = json.data || json || [];
        setProducts(data);
        setFiltered(data);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/categories")
      .then((res) => res.json())
      .then((json) => setCategories(json.data || json || []))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/amazonproducts")
      .then((res) => res.json())
      .then((json) => setAmazonProducts(json.data || json || []))
      .catch((error) => console.error("Error fetching amazonproducts:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/walmartproducts")
      .then((res) => res.json())
      .then((json) => setWalmartProducts(json.data || json || []))
      .catch((error) => console.error("Error fetching walmartproducts:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/wishlists")
      .then((res) => res.json())
      .then((json) => setWishlists(json.data || json || []))
      .catch((error) => console.error("Error fetching wishlists:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/reviews")
      .then((res) => res.json())
      .then((json) => setReviews(json.data || json || []))
      .catch((error) => console.error("Error fetching reviews:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/orders")
      .then((res) => res.json())
      .then((json) => setServerOrders(json.data || json || []))
      .catch((error) => console.error("Error fetching orders:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/carts")
      .then((res) => res.json())
      .then((json) => setCarts(json.data || json || []))
      .catch((error) => console.error("Error fetching carts:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/payments")
      .then((res) => res.json())
      .then((json) => setPayments(json.data || json || []))
      .catch((error) => console.error("Error fetching payments:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/coupons")
      .then((res) => res.json())
      .then((json) => setCoupons(json.data || json || []))
      .catch((error) => console.error("Error fetching coupons:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/posts")
      .then((res) => res.json())
      .then((json) => setPosts(json.data || json || []))
      .catch((error) => console.error("Error fetching posts:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/comments")
      .then((res) => res.json())
      .then((json) => setComments(json.data || json || []))
      .catch((error) => console.error("Error fetching comments:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/photos")
      .then((res) => res.json())
      .then((json) => setPhotos(json.data || json || []))
      .catch((error) => console.error("Error fetching photos:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/todos")
      .then((res) => res.json())
      .then((json) => setTodos(json.data || json || []))
      .catch((error) => console.error("Error fetching todos:", error));
  }, []);
  useEffect(() => {
    fetch("https://fakestoreapi.noksha.dev/api/notifications")
      .then((res) => res.json())
      .then((json) => setNotifications(json.data || json || []))
      .catch((error) => console.error("Error fetching notifications:", error));
  }, []);

  const applyFilters = (text, categoryName, currentTab = activeTab) => {
    const targetProducts = 
      currentTab === 'amazon' ? amazonProducts :
      currentTab === 'walmart' ? walmartProducts : products;

    const query = (text || '').toLowerCase().trim();
    const result = targetProducts
      .filter(item => {
        // Безопасно получаем имя категории у продукта (если это объект)
        const itemCatName = typeof item.category === 'object' && item.category !== null 
          ? (item.category.name || item.category.title) 
          : item.category;

        return !categoryName || (itemCatName && String(itemCatName).toLowerCase() === String(categoryName).toLowerCase());
      })
      .filter(item => !query || (item.title && item.title.toLowerCase().includes(query)));
    setFiltered(result);
  };

  const handleSearch = (text) => {
    setSearchText(text);
    applyFilters(text, selectedCategory);
  };

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    applyFilters(searchText, categoryName);
  };

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSelectedCategory(null);
    applyFilters(searchText, null, tabName);
  };

  // --- Логика Корзины ---
  const addToCart = (product) => {
    const productId = product._id || product.id;
    const isExist = cart.some(item => (item._id || item.id) === productId);
    setCart(isExist 
      ? cart.map(item => (item._id || item.id) === productId ? { ...item, quantity: item.quantity + 1 } : item)
      : [...cart, { ...product, quantity: 1 }]
    );
  };

  const removeFromCart = (productId) => {
    const target = cart.find(item => (item._id || item.id) === productId);
    setCart(target?.quantity === 1 
      ? cart.filter(item => (item._id || item.id) !== productId)
      : cart.map(item => (item._id || item.id) === productId ? { ...item, quantity: item.quantity - 1 } : item)
    );
  };

  const rawTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = activeCoupon ? (rawTotal * (activeCoupon.discount / 100)) : 0;
  const cartTotal = rawTotal - discount;

  const handleCheckout = () => {
    if (!cart.length) return;

    setOrders([{
      id: orders.length + 1,
      date: new Date().toLocaleDateString('ru-RU'), 
      total: cartTotal,
      count: cart.reduce((sum, item) => sum + item.quantity, 0)
    }, ...orders]); 
    setCart([]); 
    setActiveCoupon(null);
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(t => (t._id || t.id) === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="container-fluid mt-4">
      <h2 className="text-center fw-bold mb-3">Me</h2>
  
      <div className="mx-auto mb-4" style={{ maxWidth: '400px' }}>
        <input 
          type="text" 
          className="form-control p-2 text-center" 
          placeholder="Поиск товара по каталогу" 
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ borderRadius: '10px' }}
        />
      </div>

      <div className="d-flex justify-content-center gap-2 flex-wrap mb-3 border-bottom pb-3">
        <button className={`btn btn-sm rounded-pill px-3 ${activeTab === 'standard' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => handleTabChange('standard')}>🛍️ Стандарт ({products.length})</button>
        <button className={`btn btn-sm rounded-pill px-3 ${activeTab === 'amazon' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => handleTabChange('amazon')}>📦 Amazon ({amazonProducts.length})</button>
        <button className={`btn btn-sm rounded-pill px-3 ${activeTab === 'walmart' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => handleTabChange('walmart')}>🛒 Walmart ({walmartProducts.length})</button>
        <button className={`btn btn-sm rounded-pill px-3 ${activeTab === 'posts' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => handleTabChange('posts')}>📝 Блог ({posts.length})</button>
        <button className={`btn btn-sm rounded-pill px-3 ${activeTab === 'todos' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => handleTabChange('todos')}>✅ Задачи ({todos.length})</button>
        <button className={`btn btn-sm rounded-pill px-3 ${activeTab === 'coupons' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => handleTabChange('coupons')}>🎟️ Купоны ({coupons.length})</button>
      </div>
      {['standard', 'amazon', 'walmart'].includes(activeTab) && (
        <div className="d-flex justify-content-center gap-2 flex-wrap mb-5">
          <button 
            className={`btn btn-sm ${!selectedCategory ? 'btn-dark' : 'btn-outline-dark'}`}
            onClick={() => handleCategorySelect(null)}
            style={{ borderRadius: '20px', padding: '6px 15px' }}
          >
            All
          </button>
          {categories.map((cat, index) => {
            const catName = typeof cat === 'object' && cat !== null ? (cat.name || cat.title || 'Category') : cat;
            const catId = typeof cat === 'object' && cat !== null ? (cat._id || cat.id || index) : index;
            return (
              <button
                key={catId}
                className={`btn btn-sm ${selectedCategory === catName ? 'btn-dark' : 'btn-outline-dark'}`}
                onClick={() => handleCategorySelect(catName)}
                style={{ borderRadius: '20px', padding: '6px 15px', textTransform: 'capitalize' }}
              >
                {catName}
              </button>
            );
          })}
        </div>
      )}

      <div className="row">
        
        <div className="col-md-8">
          {['standard', 'amazon', 'walmart'].includes(activeTab) && (
            <div>
              <h4 className="mb-4 text-capitalize">{activeTab} Products</h4>
              <div className="row g-3">
                {filtered.length ? (
                  filtered.map(item => {
                    const itemCatName = typeof item.category === 'object' && item.category !== null 
                      ? (item.category.name || item.category.title || 'Other') 
                      : (item.category || 'Other');
                    return (
                      <div key={item._id || item.id} className="col-sm-6 col-md-4">
                        <div className="card h-100 p-2 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                          <button 
                            className="btn btn-dark position-absolute rounded-circle" 
                            style={{ top: '15px', right: '15px', width: '32px', height: '32px', padding: 0, zIndex: 2 }}
                            onClick={() => addToCart(item)}
                          >
                            +
                          </button>
                          <img 
                            src={Array.isArray(item.images) ? item.images[0] : (item.image || 'https://via.placeholder.com/180')} 
                            alt={item.title} 
                            className="card-img-top rounded" 
                            style={{ height: '180px', objectFit: 'contain', background: '#fff' }} 
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/180' }}
                          />
                          <div className="card-body px-1 py-2 d-flex justify-content-between align-items-center">
                            <div className="text-truncate me-2" style={{ maxWidth: '70%' }}>
                              <span className="text-dark small d-block text-truncate fw-semibold">{item.title}</span>
                              <span className="text-muted" style={{ fontSize: '10px', textTransform: 'capitalize' }}>
                                {itemCatName}
                              </span>
                            </div>
                            <span className="fw-bold">${item.price}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-muted ms-3">No products found...</p>
                )}
              </div>
            </div>
          )}
          {activeTab === 'users' && (
            <div>
              <h4 className="mb-4">Users Database</h4>
             
            </div>
          )}

          {activeTab === 'posts' && (
            <div>
              <h4 className="mb-4">Blog Posts & Comments</h4>
              <div className="row g-3">
                {posts.map(post => {
                  const pId = post._id || post.id;
                  const postComments = comments.filter(c => c.postId === pId || c.post === pId);
                  return (
                    <div key={pId} className="col-md-12">
                      <div className="card p-3 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                        <h5 className="fw-bold text-dark">{post.title}</h5>
                        <p className="text-muted small">{post.body}</p>
                        <hr className="my-2" />
                        <span className="small fw-bold text-secondary d-block mb-2">💬 Comments ({postComments.length})</span>
                        {postComments.map(c => (
                          <div key={c._id || c.id} className="p-2 bg-light rounded mb-1" style={{ fontSize: '12px' }}>
                            <strong>{c.email || 'Guest'}:</strong> {c.body || c.comment}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'todos' && (
            <div>
              <h4 className="mb-4">Global Todos Tasks</h4>
              <div className="card p-3 border-0 shadow-sm" style={{ borderRadius: '15px' }}>
                <div className="list-group list-group-flush">
                  {todos.map(todo => {
                    const tId = todo._id || todo.id;
                    return (
                      <div key={tId} className="list-group-item d-flex justify-content-between align-items-center py-2 border-0 border-bottom">
                        <div className="d-flex align-items-center gap-2">
                          <input 
                            type="checkbox" 
                            className="form-check-input" 
                            checked={todo.completed || false} 
                            onChange={() => handleToggleTodo(tId)} 
                          />
                          <span className={todo.completed ? 'text-decoration-line-through text-muted' : 'fw-semibold'}>{todo.title}</span>
                        </div>
                        <span className={`badge ${todo.completed ? 'bg-success' : 'bg-warning text-dark'}`}>
                          {todo.completed ? 'Done' : 'Pending'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'coupons' && (
            <div>
              <h4 className="mb-4">Store Coupons</h4>
              <div className="row g-3">
                {coupons.map(coupon => (
                  <div key={coupon._id || coupon.id} className="col-md-4">
                    <div className="card p-3 border-2 border-dashed border-success text-center bg-light" style={{ borderRadius: '15px' }}>
                      <h4 className="fw-bold text-success mb-2">{coupon.code}</h4>
                      <p className="small text-muted mb-3">Discount: {coupon.discount}%</p>
                      <button className="btn btn-sm btn-success w-100 rounded-pill" onClick={() => { setActiveCoupon(coupon); handleTabChange('standard'); }}>
                        Apply Coupon
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
        <div className="col-md-4">
          
          <div className="card p-3 border shadow-sm mb-4" style={{ borderRadius: '15px' }}>
            <h4 className="fw-normal border-bottom pb-2">My Order</h4>
            {!cart.length ? (
              <p className="text-muted my-3 small">Your cart is empty.</p>
            ) : (
              <div>
                <div className="overflow-auto" style={{ maxHeight: '240px' }}>
                  {cart.map(item => {
                    const itemId = item._id || item.id;
                    return (
                      <div key={itemId} className="d-flex justify-content-between align-items-center my-3">
                        <span className="small text-truncate" style={{ maxWidth: '140px' }}>{item.title}</span>
                        <div className="d-flex align-items-center gap-2">
                          <button className="btn btn-sm btn-light py-0" onClick={() => removeFromCart(itemId)}>-</button>
                          <span className="small fw-bold">{item.quantity}</span>
                          <button className="btn btn-sm btn-light py-0" onClick={() => addToCart(item)}>+</button>
                          <span className="small fw-bold ms-2">${item.price * item.quantity}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {activeCoupon && (
                  <div className="d-flex justify-content-between text-success small border-top pt-2 mt-2">
                    <span>Coupon Applied: <b>{activeCoupon.code}</b></span>
                    <span>-{activeCoupon.discount}%</span>
                  </div>
                )}

                <div className="d-flex justify-content-between align-items-center border-top pt-2 mt-3">
                  <span className="text-muted">Total:</span>
                  <span className="fs-5 fw-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn btn-dark w-100 mt-3" onClick={handleCheckout}>Checkout</button>
              </div>
            )}
          </div>
          <div className="card p-3 border shadow-sm" style={{ borderRadius: '15px' }}>
            <h4 className="fw-normal border-bottom pb-2">My Orders</h4>
            {!orders.length ? (
              <p className="text-muted my-2 small">No orders yet.</p>
            ) : (
              <div className="d-flex flex-column gap-2 mt-2">
                {orders.map(order => (
                  <div key={order.id} className="p-2 border rounded d-flex justify-content-between align-items-center" style={{ fontSize: '13px' }}>
                    <div>
                      <div>📅 {order.date}</div>
                      <div className="text-muted">🛍️ {order.count} items</div>
                    </div>
                    <span className="fw-bold fs-6">${order.total.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
export default function App() {
  return <Tip />;
}