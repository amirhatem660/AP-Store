import { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Search, Menu, X, Plus, Trash2, Edit, ArrowLeft, Minus, Eye, Lock, Phone, CreditCard, DollarSign, Home, Shirt, Watch, Glasses, Smartphone, Footprints, Headphones, Package, Send, CheckCircle, User, Upload, ExternalLink, Image, Check } from 'lucide-react';

// ==================== TYPES ====================
type Category = 'all' | 'clothes' | 'watches' | 'glasses' | 'phones' | 'home' | 'shoes' | 'accessories';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: Category;
  description: string;
  inStock: boolean;
  featured?: boolean;
  amazonLink?: string;
  profit?: number;
}

interface CartItem extends Product {
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  date: string;
}

// ==================== DEMO PRODUCTS ====================
const DEMO_PRODUCTS: Product[] = [
  { id: '1', name: 'تيشيرت رجالي كلاسيكي', price: 299, originalPrice: 450, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', category: 'clothes', description: 'تيشيرت قطن 100% مريح وجودة عالية', inStock: true, featured: true, profit: 10 },
  { id: '2', name: 'ساعة يد فاخرة', price: 1299, originalPrice: 1800, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', category: 'watches', description: 'ساعة يد أنيقة بتصميم كلاسيكي فاخر', inStock: true, featured: true, profit: 10 },
  { id: '3', name: 'نظارة شمسية أنيقة', price: 450, originalPrice: 650, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', category: 'glasses', description: 'نظارة شمسية حماية UV400 تصميم عصري', inStock: true, featured: true, profit: 5 },
  { id: '4', name: 'آيفون 15 برو ماكس', price: 58999, originalPrice: 62999, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', category: 'phones', description: 'أحدث هواتف آبل مع كاميرا احترافية', inStock: true, featured: true, profit: 10 },
  { id: '5', name: 'لامب مكتبي مودرن', price: 899, originalPrice: 1200, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6a6?w=400', category: 'home', description: 'إضاءة مكتبي LED قابل للتعديل مع منفذ USB', inStock: true, profit: 10 },
  { id: '6', name: 'حذاء رياضي Nike Air', price: 2199, originalPrice: 2800, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', category: 'shoes', description: 'حذاء رياضي مريح بتقنية Air Max', inStock: true, featured: true, profit: 10 },
  { id: '7', name: 'سماعة بلوتوث لاسلكية', price: 799, originalPrice: 1100, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', category: 'accessories', description: 'سماعة بلوتوث مع صوت نقي وباس عميق', inStock: true, profit: 10 },
  { id: '8', name: 'بنطلون جينز كلاسيك', price: 549, originalPrice: 750, image: 'https://images.unsplash.com/photo-1542272617-08f086302542?w=400', category: 'clothes', description: 'بنطلون جينز قطن جودة عالية مقاسات متنوعة', inStock: true, profit: 5 },
  { id: '9', name: 'ساعة ذكية Apple Watch', price: 8999, originalPrice: 10500, image: 'https://images.unsplash.com/photo-1546868871-af0de7e40c6e?w=400', category: 'watches', description: 'ساعة ذكية مع تتبع اللياقة والصحة', inStock: true, featured: true, profit: 10 },
  { id: '10', name: 'نظارة طبية أنيقة', price: 350, originalPrice: 500, image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=400', category: 'glasses', description: 'إطار نظارة طبية خفيف ومتين', inStock: true, profit: 5 },
  { id: '11', name: 'شاحن سريع 65W', price: 299, originalPrice: 450, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400', category: 'accessories', description: 'شاحن سريع متعدد المنافذ لجميع الأجهزة', inStock: true, profit: 5 },
  { id: '12', name: 'ستارة مودرن ذكية', price: 1899, originalPrice: 2400, image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400', category: 'home', description: 'ستارة كهربائية ذكية مع ريموت كنترول', inStock: true, profit: 10 },
  { id: '13', name: 'حذاء كاجوال كلاسيك', price: 899, originalPrice: 1200, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400', category: 'shoes', description: 'حذاء كاجوال أنيق مناسب للخروج والعمل', inStock: true, profit: 10 },
  { id: '14', name: 'جاكيت جلد فاخر', price: 2499, originalPrice: 3500, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', category: 'clothes', description: 'جاكيت جلد طبيعي بتصميم كلاسيكي فاخر', inStock: true, profit: 10 },
  { id: '15', name: 'سامسونج جالاكسي S24', price: 42999, originalPrice: 47999, image: 'https://images.unsplash.com/photo-1610945265078-3858a0b5d8f4?w=400', category: 'phones', description: 'هاتف سامسونج الرائد مع كاميرا 200MP', inStock: true, featured: true, profit: 10 },
  { id: '16', name: 'فازة مودرن ديكور', price: 299, originalPrice: 450, image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=400', category: 'home', description: 'فازة سيراميك بتصميم عصري لديكور البيت', inStock: true, profit: 5 },
];

const CATEGORIES: { key: Category; label: string; icon: any }[] = [
  { key: 'all', label: 'الكل', icon: Package },
  { key: 'clothes', label: 'ملابس', icon: Shirt },
  { key: 'watches', label: 'ساعات', icon: Watch },
  { key: 'glasses', label: 'نظارات', icon: Glasses },
  { key: 'phones', label: 'موبايلات', icon: Smartphone },
  { key: 'home', label: 'أجهزة منزلية', icon: Home },
  { key: 'shoes', label: 'أحذية', icon: Footprints },
  { key: 'accessories', label: 'إكسسوارات', icon: Headphones },
];

const CATEGORY_LABELS: Record<string, string> = {
  clothes: 'ملابس', watches: 'ساعات', glasses: 'نظارات', phones: 'موبايلات',
  home: 'أجهزة منزلية', shoes: 'أحذية', accessories: 'إكسسوارات'
};

const PAYMENT_LABELS: Record<string, string> = {
  cod: 'الدفع عند الاستلام',
  instapay: 'انستا باي',
  vodafone: 'فودافون كاش'
};

// ==================== STORAGE UTILS ====================
const storage = {
  getProducts: (): Product[] => {
    const data = localStorage.getItem('apstore_products');
    return data ? JSON.parse(data) : DEMO_PRODUCTS;
  },
  saveProducts: (products: Product[]) => localStorage.setItem('apstore_products', JSON.stringify(products)),
  getOrders: (): Order[] => {
    const data = localStorage.getItem('apstore_orders');
    return data ? JSON.parse(data) : [];
  },
  saveOrders: (orders: Order[]) => localStorage.setItem('apstore_orders', JSON.stringify(orders)),
  getCart: (): CartItem[] => {
    const data = localStorage.getItem('apstore_cart');
    return data ? JSON.parse(data) : [];
  },
  saveCart: (cart: CartItem[]) => localStorage.setItem('apstore_cart', JSON.stringify(cart)),
};

// ==================== IMAGE CONVERSION ====================
const imageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

function App() {
  const [view, setView] = useState<'home' | 'cart' | 'checkout' | 'admin' | 'product' | 'orders'>('home');
  const [products, setProducts] = useState<Product[]>(storage.getProducts());
  const [cart, setCart] = useState<CartItem[]>(storage.getCart());
  const [orders, setOrders] = useState<Order[]>(storage.getOrders());
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderSentWhatsapp, setOrderSentWhatsapp] = useState(false);

  useEffect(() => storage.saveProducts(products), [products]);
  useEffect(() => storage.saveCart(cart), [cart]);
  useEffect(() => storage.saveOrders(orders), [orders]);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = products.filter(p => p.featured);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowCartDrawer(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAdminLogin = () => {
    if (adminCode === '1577') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminCode('');
      setView('admin');
    } else {
      alert('الرمز السري غير صحيح!');
    }
  };

  const generateWhatsAppLink = (order: Order) => {
    const phone = '01062642819';
    let message = `🛒 طلب جديد من AP Store!\n\n`;
    message += `📋 رقم الطلب: #${order.id.slice(-6)}\n`;
    message += `👤 العميل: ${order.customerName}\n`;
    message += `📱 التليفون: ${order.phone}\n`;
    message += `📍 العنوان: ${order.address}\n`;
    message += `💳 طريقة الدفع: ${PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}\n\n`;
    message += `📦 المنتجات:\n`;
    order.items.forEach((item, i) => {
      message += `${i + 1}. ${item.name} - ${item.quantity} × ${item.price} ج.م = ${item.quantity * item.price} ج.م\n`;
      if (item.amazonLink) {
        message += `   🔗 رابط أمازون: ${item.amazonLink}\n`;
      }
    });
    message += `\n📊 المجموع: ${order.total} ج.م\n`;
    message += `🚚 الشحن: 50 ج.م\n`;
    message += `💰 الإجمالي: ${order.total + 50} ج.م\n`;
    
    // Add profit info for admin
    const totalProfit = order.items.reduce((sum, item) => sum + (item.profit || 0) * item.quantity, 0);
    message += `💵 الأرباح المتوقعة: ${totalProfit} ج.م\n`;

    return `https://wa.me/20${phone}?text=${encodeURIComponent(message)}`;
  };

  // ==================== ADMIN PANEL ====================
  const AdminPanel = () => {
    const [adminTab, setAdminTab] = useState<'products' | 'orders' | 'add'>('products');
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [newProduct, setNewProduct] = useState<Partial<Product>>({
      category: 'clothes', inStock: true, price: 0, name: '', description: '', image: '', profit: 5
    });
    const [imagePreview, setImagePreview] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const editFileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const base64 = await imageToBase64(file);
        setImagePreview(base64);
        setNewProduct(prev => ({ ...prev, image: base64 }));
      } catch {
        alert('فشل في تحميل الصورة');
      }
    };

    const handleEditImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !editingProduct) return;
      try {
        const base64 = await imageToBase64(file);
        setEditingProduct({ ...editingProduct, image: base64 });
      } catch {
        alert('فشل في تحميل الصورة');
      }
    };

    const handleDeleteProduct = (id: string) => {
      if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
        setProducts(prev => prev.filter(p => p.id !== id));
      }
    };

    const handleAddProduct = () => {
      if (!newProduct.name || !newProduct.price) {
        alert('يرجى ملء اسم المنتج والسعر');
        return;
      }
      const product: Product = {
        id: Date.now().toString(),
        name: newProduct.name,
        price: Number(newProduct.price),
        originalPrice: newProduct.originalPrice ? Number(newProduct.originalPrice) : undefined,
        image: newProduct.image || 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
        category: newProduct.category as Category,
        description: newProduct.description || '',
        inStock: newProduct.inStock ?? true,
        amazonLink: newProduct.amazonLink || '',
        profit: Number(newProduct.profit) || 5,
      };
      setProducts(prev => [...prev, product]);
      setNewProduct({ category: 'clothes', inStock: true, price: 0, name: '', description: '', image: '', profit: 5 });
      setImagePreview('');
      setAdminTab('products');
      alert('تم إضافة المنتج بنجاح!');
    };

    const handleUpdateProduct = () => {
      if (!editingProduct) return;
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p));
      setEditingProduct(null);
      alert('تم تحديث المنتج بنجاح!');
    };

    const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    };

    const handleDeleteOrder = (orderId: string) => {
      if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
        setOrders(prev => prev.filter(o => o.id !== orderId));
      }
    };

    const handleClearAllData = () => {
      if (confirm('هل أنت متأكد من حذف جميع البيانات؟ لا يمكن التراجع عن هذا الإجراء!')) {
        setProducts(DEMO_PRODUCTS);
        setOrders([]);
        setCart([]);
        localStorage.clear();
        alert('تم حذف جميع البيانات بنجاح!');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <div className="bg-slate-900 text-white p-4 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-bold">لوحة التحكم - AP Store</h2>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={handleClearAllData} className="px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-sm transition">
                مسح كل البيانات
              </button>
              <button onClick={() => { setIsAdmin(false); setView('home'); }} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition">
                خروج
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-4">
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { key: 'products' as const, label: 'المنتجات', icon: Package },
              { key: 'orders' as const, label: 'الطلبات', icon: ShoppingCart },
              { key: 'add' as const, label: 'إضافة منتج', icon: Plus },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => { setAdminTab(tab.key); setEditingProduct(null); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                  adminTab === tab.key ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 hover:bg-slate-100 border'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {adminTab === 'products' && (
            <div>
              <h3 className="text-lg font-bold mb-4">إدارة المنتجات ({products.length})</h3>
              <div className="grid gap-4">
                {products.map(product => (
                  <div key={product.id} className="bg-white rounded-xl p-4 shadow-sm border flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm">{product.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{CATEGORY_LABELS[product.category]}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-green-600 font-bold">{product.price} ج.م</span>
                        {product.originalPrice && <span className="text-gray-400 line-through text-xs">{product.originalPrice} ج.م</span>}
                        {product.profit && <span className="text-amber-600 text-xs bg-amber-50 px-1.5 py-0.5 rounded">+{product.profit} ربح</span>}
                      </div>
                      {product.amazonLink && (
                        <a href={product.amazonLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 flex items-center gap-1 mt-1">
                          <ExternalLink className="w-3 h-3" /> رابط أمازون
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setEditingProduct(product)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {editingProduct && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setEditingProduct(null)}>
              <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold mb-4">تعديل المنتج</h3>
                <div className="space-y-3">
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <img src={editingProduct.image} alt={editingProduct.name} className="w-32 h-32 object-cover rounded-xl border" />
                      <button onClick={() => editFileInputRef.current?.click()} className="absolute bottom-1 left-1 p-1.5 bg-slate-900 text-white rounded-lg text-xs">
                        <Upload className="w-3 h-3" />
                      </button>
                      <input ref={editFileInputRef} type="file" accept="image/*" onChange={handleEditImageUpload} className="hidden" />
                    </div>
                  </div>
                  <input type="text" value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                    className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="اسم المنتج" />
                  <div className="flex gap-3">
                    <input type="number" value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                      className="flex-1 border rounded-lg px-3 py-2 text-sm" placeholder="السعر" />
                    <input type="number" value={editingProduct.originalPrice || ''} onChange={e => setEditingProduct({...editingProduct, originalPrice: Number(e.target.value) || undefined})}
                      className="flex-1 border rounded-lg px-3 py-2 text-sm" placeholder="السعر قبل الخصم" />
                  </div>
                  <input type="number" value={editingProduct.profit || ''} onChange={e => setEditingProduct({...editingProduct, profit: Number(e.target.value)})}
                    className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="الربح (مثلاً: 5 أو 10 جنيه)" />
                  <input type="text" value={editingProduct.amazonLink || ''} onChange={e => setEditingProduct({...editingProduct, amazonLink: e.target.value})}
                    className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="رابط المنتج على أمازون" />
                  <textarea value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                    className="w-full border rounded-lg px-3 py-2 text-sm h-20" placeholder="الوصف" />
                  <select value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value as Category})}
                    className="w-full border rounded-lg px-3 py-2 text-sm">
                    {CATEGORIES.filter(c => c.key !== 'all').map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <button onClick={handleUpdateProduct} className="flex-1 bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition">حفظ التعديلات</button>
                    <button onClick={() => setEditingProduct(null)} className="flex-1 border py-2 rounded-lg hover:bg-gray-50 transition">إلغاء</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {adminTab === 'orders' && (
            <div>
              <h3 className="text-lg font-bold mb-4">الطلبات الواردة ({orders.length})</h3>
              {orders.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3" />
                  <p>لا توجد طلبات واردة بعد</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {orders.map(order => (
                    <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-sm font-bold">طلب رقم #{order.id.slice(-6)}</span>
                          <span className="text-xs text-gray-400 mr-2">{order.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <select value={order.status} onChange={e => handleUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                            className="text-xs border rounded-lg px-2 py-1">
                            <option value="pending">قيد الانتظار</option>
                            <option value="confirmed">تم التأكيد</option>
                            <option value="shipped">تم الشحن</option>
                            <option value="delivered">تم التوصيل</option>
                          </select>
                          <button onClick={() => handleDeleteOrder(order.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 mb-2">
                        <p><strong>العميل:</strong> {order.customerName} - {order.phone}</p>
                        <p><strong>العنوان:</strong> {order.address}</p>
                        <p><strong>طريقة الدفع:</strong> {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}</p>
                      </div>
                      <div className="border-t pt-2">
                        <p className="text-xs text-gray-500 mb-1">المنتجات:</p>
                        {order.items.map(item => (
                          <div key={item.id} className="text-xs">
                            <p>- {item.name} × {item.quantity} ({item.price * item.quantity} ج.م)</p>
                            {item.amazonLink && (
                              <a href={item.amazonLink} target="_blank" rel="noopener noreferrer" className="text-blue-500 flex items-center gap-1 mr-3">
                                <ExternalLink className="w-3 h-3" /> رابط أمازون
                              </a>
                            )}
                          </div>
                        ))}
                        <p className="text-sm font-bold mt-2 text-green-600">الإجمالي: {order.total + 50} ج.م</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {adminTab === 'add' && (
            <div className="max-w-lg">
              <h3 className="text-lg font-bold mb-4">إضافة منتج جديد</h3>
              <div className="bg-white rounded-xl p-6 shadow-sm border space-y-3">
                {/* Image Upload */}
                <div className="flex flex-col items-center mb-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-40 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-slate-900 transition bg-gray-50"
                  >
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <div className="text-center">
                        <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">اضغط لرفع صورة المنتج</p>
                        <p className="text-xs text-gray-400">أو الصق رابط الصورة أدناه</p>
                      </div>
                    )}
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </div>
                
                <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="اسم المنتج *" />
                <div className="flex gap-3">
                  <input type="number" value={newProduct.price || ''} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                    className="flex-1 border rounded-lg px-3 py-2 text-sm" placeholder="السعر *" />
                  <input type="number" value={newProduct.originalPrice || ''} onChange={e => setNewProduct({...newProduct, originalPrice: Number(e.target.value) || undefined})}
                    className="flex-1 border rounded-lg px-3 py-2 text-sm" placeholder="السعر قبل الخصم" />
                </div>
                <input type="number" value={newProduct.profit || ''} onChange={e => setNewProduct({...newProduct, profit: Number(e.target.value)})}
                  className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="الربح (مثلاً: 5 أو 10 جنيه)" />
                <input type="text" value={newProduct.amazonLink || ''} onChange={e => setNewProduct({...newProduct, amazonLink: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="رابط المنتج على أمازون (اختياري)" />
                <input type="text" value={newProduct.image && !imagePreview ? newProduct.image : ''} onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="أو رابط الصورة مباشرة" />
                <textarea value={newProduct.description || ''} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full border rounded-lg px-3 py-2 text-sm h-20" placeholder="وصف المنتج" />
                <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})}
                  className="w-full border rounded-lg px-3 py-2 text-sm">
                  {CATEGORIES.filter(c => c.key !== 'all').map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
                <button onClick={handleAddProduct} className="w-full bg-slate-900 text-white py-2.5 rounded-lg hover:bg-slate-800 transition font-medium">
                  إضافة المنتج
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==================== CHECKOUT PAGE ====================
  const CheckoutPage = () => {
    const [formData, setFormData] = useState({ name: '', phone: '', address: '', payment: 'cod' });
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!formData.name || !formData.phone || !formData.address) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
      }
      setSubmitting(true);
      const order: Order = {
        id: Date.now().toString(),
        customerName: formData.name,
        phone: formData.phone,
        address: formData.address,
        items: [...cart],
        total: cartTotal,
        paymentMethod: formData.payment,
        status: 'pending',
        date: new Date().toLocaleDateString('ar-EG'),
      };
      setTimeout(() => {
        setOrders(prev => [order, ...prev]);
        setCart([]);
        setSubmitting(false);
        setOrderSuccess(true);
        
        // Open WhatsApp with order details
        const waLink = generateWhatsAppLink(order);
        window.open(waLink, '_blank');
        setOrderSentWhatsapp(true);
      }, 800);
    };

    if (orderSuccess) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="rtl">
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center max-w-md w-full">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">تم تأكيد طلبك بنجاح!</h2>
            <p className="text-gray-500 mb-4">تم إرسال تفاصيل الطلب عبر واتساب</p>
            
            {orderSentWhatsapp && (
              <div className="bg-green-50 rounded-lg p-4 mb-6 text-right">
                <p className="text-sm text-green-700 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  تم فتح واتساب لإرسال الطلب
                </p>
              </div>
            )}
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-right text-sm space-y-2">
              <p><strong>رقم التواصل:</strong> 01062642819</p>
              <p><strong>اسم المتجر:</strong> AP Store</p>
            </div>
            
            <button onClick={() => { setOrderSuccess(false); setOrderSentWhatsapp(false); setView('home'); }} 
              className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 transition">
              العودة للصفحة الرئيسية
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <div className="max-w-2xl mx-auto p-4">
          <button onClick={() => setView('cart')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            العودة للسلة
          </button>
          <h2 className="text-2xl font-bold mb-6">إتمام الطلب</h2>
          
          {/* Order Summary */}
          <div className="bg-white rounded-xl p-4 shadow-sm border mb-4">
            <h3 className="font-bold mb-3">ملخص الطلب</h3>
            <div className="space-y-2">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-gray-500">الكمية: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold">{item.price * item.quantity} ج.م</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
            <h3 className="font-bold mb-4 flex items-center gap-2"><User className="w-5 h-5" /> بيانات العميل</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full border rounded-lg px-4 py-3 text-sm" placeholder="الاسم بالكامل *" required />
              <input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full border rounded-lg px-4 py-3 text-sm" placeholder="رقم التليفون *" required />
              <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
                className="w-full border rounded-lg px-4 py-3 text-sm h-24" placeholder="العنوان بالتفصيل *" required />
              
              <div>
                <h4 className="font-bold mb-3 flex items-center gap-2"><CreditCard className="w-5 h-5" /> طريقة الدفع</h4>
                <div className="space-y-2">
                  {[
                    { key: 'cod', label: 'الدفع عند الاستلام', icon: DollarSign, desc: 'ادفع نقداً لما يوصلك الطلب' },
                    { key: 'instapay', label: 'انستا باي', icon: CreditCard, desc: 'الرقم: 01062642819 (AP Store)' },
                    { key: 'vodafone', label: 'فودافون كاش', icon: Phone, desc: 'الرقم: 01062642819 (AP Store)' },
                  ].map(method => (
                    <label key={method.key} className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${formData.payment === method.key ? 'border-green-500 bg-green-50' : 'hover:bg-gray-50'}`}>
                      <input type="radio" name="payment" value={method.key} checked={formData.payment === method.key}
                        onChange={e => setFormData({...formData, payment: e.target.value})} className="w-4 h-4 accent-green-600" />
                      <method.icon className="w-5 h-5 text-slate-600" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{method.label}</p>
                        <p className="text-xs text-gray-500">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-sm mb-1"><span>المجموع:</span><span>{cartTotal} ج.م</span></div>
                <div className="flex justify-between text-sm mb-1"><span>الشحن:</span><span>50 ج.م</span></div>
                <div className="flex justify-between font-bold text-lg mt-2"><span>الإجمالي:</span><span className="text-green-600">{cartTotal + 50} ج.م</span></div>
              </div>

              <button type="submit" disabled={submitting}
                className="w-full bg-slate-900 text-white py-3.5 rounded-xl hover:bg-slate-800 transition font-medium flex items-center justify-center gap-2 disabled:opacity-70">
                {submitting ? 'جاري إرسال الطلب...' : <><Send className="w-4 h-4" /> تأكيد الطلب وإرسال عبر واتساب</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  // ==================== PRODUCT DETAIL ====================
  const ProductDetail = () => {
    if (!selectedProduct) return null;
    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <div className="max-w-4xl mx-auto p-4">
          <button onClick={() => setView('home')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            العودة
          </button>
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="bg-gray-100">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-80 md:h-full object-cover" />
              </div>
              <div className="p-6">
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{CATEGORY_LABELS[selectedProduct.category]}</span>
                <h2 className="text-2xl font-bold mt-3">{selectedProduct.name}</h2>
                <p className="text-gray-500 mt-2 text-sm">{selectedProduct.description}</p>
                <div className="flex items-center gap-3 mt-4">
                  <span className="text-2xl font-bold text-green-600">{selectedProduct.price} ج.م</span>
                  {selectedProduct.originalPrice && <span className="text-gray-400 line-through">{selectedProduct.originalPrice} ج.م</span>}
                </div>
                {selectedProduct.profit && (
                  <p className="text-xs text-amber-600 bg-amber-50 inline-block px-2 py-1 rounded mt-2">
                    الربح: +{selectedProduct.profit} ج.م
                  </p>
                )}
                {!selectedProduct.inStock && <p className="text-red-500 text-sm mt-2">غير متوفر حالياً</p>}
                
                {selectedProduct.amazonLink && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-800 font-medium mb-2 flex items-center gap-1">
                      <ExternalLink className="w-4 h-4" />
                      المنتج متاح على أمازون
                    </p>
                    <a href={selectedProduct.amazonLink} target="_blank" rel="noopener noreferrer" 
                      className="text-xs text-blue-600 underline break-all">{selectedProduct.amazonLink}</a>
                  </div>
                )}
                
                <div className="flex gap-3 mt-6">
                  <button onClick={() => { addToCart(selectedProduct); setView('home'); }} disabled={!selectedProduct.inStock}
                    className="flex-1 bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 transition disabled:opacity-50 flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    أضف للسلة
                  </button>
                  {selectedProduct.amazonLink && (
                    <a href={selectedProduct.amazonLink} target="_blank" rel="noopener noreferrer"
                      className="px-4 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition flex items-center justify-center gap-2">
                      <ExternalLink className="w-5 h-5" />
                      أمازون
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ==================== MAIN RENDER ====================
  if (view === 'admin' && isAdmin) return <AdminPanel />;
  if (view === 'checkout') return <CheckoutPage />;
  if (view === 'product') return <ProductDetail />;

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* ==================== HEADER ==================== */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
              <img src="/images/logo-icon.png" alt="AP Store" className="w-10 h-10 object-contain rounded-lg" />
              <span className="text-xl font-bold text-slate-900 hidden sm:inline">AP Store</span>
            </div>

            <div className="flex-1 max-w-lg mx-4">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن منتج..." className="w-full border rounded-lg pr-10 pl-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setShowCartDrawer(true)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                <ShoppingCart className="w-5 h-5 text-slate-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                )}
              </button>
              <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2 hover:bg-gray-100 rounded-lg transition md:hidden">
                {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <button onClick={() => setShowAdminLogin(true)}
                className="p-2 hover:bg-gray-100 rounded-lg transition hidden md:block" title="لوحة التحكم">
                <Lock className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden border-t bg-white px-4 py-3 space-y-2">
            {CATEGORIES.map(cat => (
              <button key={cat.key} onClick={() => { setSelectedCategory(cat.key); setShowMobileMenu(false); }}
                className={`flex items-center gap-2 w-full p-2 rounded-lg text-sm ${selectedCategory === cat.key ? 'bg-slate-900 text-white' : 'hover:bg-gray-50'}`}>
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
            <button onClick={() => { setShowAdminLogin(true); setShowMobileMenu(false); }}
              className="flex items-center gap-2 w-full p-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50">
              <Lock className="w-4 h-4" />
              لوحة التحكم
            </button>
          </div>
        )}
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative bg-slate-900 overflow-hidden">
        <img src="/images/hero-bg.png" alt="AP Store" className="w-full h-64 md:h-80 object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="absolute bottom-0 right-0 p-6 md:p-10 text-right">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">AP Store</h1>
          <p className="text-white/80 text-sm md:text-base">كل ما تحتاجه في مكان واحد - أجود المنتجات بأفضل الأسعار</p>
        </div>
      </section>

      {/* ==================== CATEGORY NAV ==================== */}
      <nav className="bg-white border-b sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button key={cat.key} onClick={() => setSelectedCategory(cat.key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition ${
                  selectedCategory === cat.key ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-gray-100'
                }`}>
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {selectedCategory === 'all' && !searchQuery && (
          <section className="mb-10">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-amber-500" />
              منتجات مميزة
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-bold mb-4">
            {searchQuery ? `نتائج البحث عن: "${searchQuery}"` : selectedCategory === 'all' ? 'جميع المنتجات' : CATEGORY_LABELS[selectedCategory]}
          </h2>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Search className="w-12 h-12 mx-auto mb-3" />
              <p>لا توجد منتجات مطابقة للبحث</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        <section className="mt-12 bg-slate-900 rounded-2xl p-6 md:p-10 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">تواصل معنا</h2>
          <p className="text-white/70 mb-4">للاستفسارات والطلبات الخاصة</p>
          <div className="flex items-center justify-center gap-2 text-lg">
            <Phone className="w-5 h-5 text-amber-400" />
            <span className="font-bold">01062642819</span>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t mt-10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src="/images/logo-icon.png" alt="AP Store" className="w-8 h-8 object-contain rounded" />
              <span className="font-bold text-slate-900">AP Store</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <button onClick={() => { setShowAdminLogin(true); }} className="hover:text-slate-900 transition flex items-center gap-1">
                <Lock className="w-3 h-3" /> لوحة التحكم
              </button>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> 01062642819</span>
            </div>
            <p className="text-xs text-gray-400">© 2025 AP Store. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {/* ==================== CART DRAWER ==================== */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50" onClick={() => setShowCartDrawer(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute left-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="font-bold text-lg flex items-center gap-2"><ShoppingCart className="w-5 h-5" /> سلة التسوق</h3>
              <button onClick={() => setShowCartDrawer(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {cart.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3" />
                  <p>السلة فارغة</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-green-600 font-bold text-sm">{item.price} ج.م</p>
                        <div className="flex items-center gap-2 mt-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 bg-white border rounded-md flex items-center justify-center hover:bg-gray-100"><Minus className="w-3 h-3" /></button>
                          <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 bg-white border rounded-md flex items-center justify-center hover:bg-gray-100"><Plus className="w-3 h-3" /></button>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg self-start"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t p-4 space-y-3">
                <div className="flex justify-between text-sm"><span>المجموع:</span><span className="font-bold">{cartTotal} ج.م</span></div>
                <div className="flex justify-between text-sm"><span>الشحن:</span><span className="font-bold">50 ج.م</span></div>
                <div className="flex justify-between font-bold text-lg border-t pt-2"><span>الإجمالي:</span><span className="text-green-600">{cartTotal + 50} ج.م</span></div>
                <button onClick={() => { setShowCartDrawer(false); setView('checkout'); }}
                  className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 transition font-medium">
                  إتمام الطلب
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== ADMIN LOGIN MODAL ==================== */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowAdminLogin(false)}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6 text-slate-700" />
              </div>
              <h3 className="text-lg font-bold">لوحة التحكم</h3>
              <p className="text-sm text-gray-500 mt-1">أدخل الرمز السري للوصول</p>
            </div>
            <div className="space-y-3">
              <input type="password" value={adminCode} onChange={e => setAdminCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAdminLogin()}
                className="w-full border rounded-lg px-4 py-3 text-center text-lg tracking-widest" placeholder="••••" />
              <button onClick={handleAdminLogin} className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 transition font-medium">
                دخول
              </button>
            </div>
            <button onClick={() => setShowAdminLogin(false)} className="w-full text-center text-sm text-gray-400 mt-3 hover:text-gray-600">إلغاء</button>
          </div>
        </div>
      )}
    </div>
  );

  // ==================== PRODUCT CARD COMPONENT ====================
  function ProductCard({ product }: { product: Product }) {
    const [imgError, setImgError] = useState(false);
    return (
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition group">
        <div className="relative overflow-hidden cursor-pointer" onClick={() => { setSelectedProduct(product); setView('product'); }}>
          <img 
            src={imgError ? 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400' : product.image} 
            alt={product.name} 
            onError={() => setImgError(true)}
            className="w-full h-40 object-cover group-hover:scale-105 transition duration-300" 
          />
          {product.originalPrice && (
            <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-md font-bold">
              خصم
            </span>
          )}
          {product.amazonLink && (
            <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs px-2 py-0.5 rounded-md font-bold flex items-center gap-1">
              <ExternalLink className="w-3 h-3" /> أمازون
            </span>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-medium text-sm truncate cursor-pointer" onClick={() => { setSelectedProduct(product); setView('product'); }}>{product.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-green-600 font-bold text-sm">{product.price} ج.م</span>
            {product.originalPrice && <span className="text-gray-400 text-xs line-through">{product.originalPrice} ج.م</span>}
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={() => addToCart(product)}
              className="flex-1 bg-slate-900 text-white py-2 rounded-lg text-xs hover:bg-slate-800 transition flex items-center justify-center gap-1">
              <ShoppingCart className="w-3 h-3" />
              أضف
            </button>
            <button onClick={() => { setSelectedProduct(product); setView('product'); }}
              className="p-2 border rounded-lg hover:bg-gray-50 transition">
              <Eye className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default App;
