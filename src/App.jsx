import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingBag, 
  ArrowLeft, 
  Plus, 
  Minus, 
  X, 
  ChevronRight,
  Flame,
  Settings,
  Trash2,
  Edit2,
  Package,
  TrendingUp,
  Upload,
  Info,
  Layers,
  MessageCircle,
  PlusCircle,
  Instagram,
  MapPin
} from 'lucide-react';

// --- COMPONENTE DE CEREZA PARA EL FONDO CON NEÓN MEJORADO ---
const NeonCherry = ({ size = 40, className = "", style = {} }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ 
      filter: 'drop-shadow(0 0 8px rgba(220, 38, 38, 0.8))',
      ...style 
    }}
  >
    {/* Tallos con contorno neón */}
    <path 
      d="M17 4C17 4 16 8 13 9M7 4C7 4 8 8 11 9M12 2V9" 
      stroke="#16a34a" 
      strokeWidth="1.8" 
      strokeLinecap="round"
    />
    {/* Cereza Izquierda con borde neón */}
    <circle cx="8" cy="15" r="5" fill="#dc2626" stroke="#ff4444" strokeWidth="0.5" />
    <circle cx="6.5" cy="13.5" r="1.5" fill="white" fillOpacity="0.4" />
    {/* Cereza Derecha con borde neón */}
    <circle cx="16" cy="15" r="5" fill="#b91c1c" stroke="#ff4444" strokeWidth="0.5" />
    <circle cx="14.5" cy="13.5" r="1.5" fill="white" fillOpacity="0.4" />
  </svg>
);

// --- FONDO DE CEREZAS CON MOVIMIENTO CORREGIDO ---
const FullPageCherryBackground = () => {
  const cherryLayout = useMemo(() => {
    const items = [];
    const count = 12; 
    for (let i = 0; i < count; i++) {
      items.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        rotation: Math.random() * 360,
        size: 30 + Math.random() * 40,
        opacity: 0.15 + Math.random() * 0.15, // Un poco más visibles
        delay: Math.random() * -30,
        duration: 15 + Math.random() * 20
      });
    }
    return items;
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#020202]">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-red-950/20 via-transparent to-transparent" />
      {cherryLayout.map((cherry) => (
        <div 
          key={cherry.id}
          className="absolute animate-cherry-float"
          style={{
            top: `${cherry.top}%`,
            left: `${cherry.left}%`,
            opacity: cherry.opacity,
            animationDuration: `${cherry.duration}s`,
            animationDelay: `${cherry.delay}s`,
            transform: `rotate(${cherry.rotation}deg)`
          }}
        >
          <NeonCherry size={cherry.size} />
        </div>
      ))}
    </div>
  );
};

const INITIAL_CATEGORIES = ["Cristalería", "Grinders", "Rolling Papers", "Accesorios"];
const INITIAL_PRODUCTS = [
  { id: 1, name: "Bong 'Cherry Red'", price: 120000, category: "Cristalería", description: "Bong premium de borosilicato.", image: "https://images.unsplash.com/photo-1556321245-084360-1e5b72186716?w=400&h=500&fit=crop", featured: true },
  { id: 2, name: "Grinder CNC", price: 45000, category: "Grinders", description: "Triturado perfecto.", image: "https://images.unsplash.com/photo-1610444355523-d3434680879d?w=400&h=500&fit=crop", featured: false },
  { id: 3, name: "Papel Raw Black", price: 8000, category: "Rolling Papers", description: "Papel ultra fino.", image: "https://images.unsplash.com/photo-1614742717013-108170c897f2?w=400&h=500&fit=crop", featured: false },
  { id: 4, name: "Bandeja Bamboo", price: 55000, category: "Accesorios", description: "Bandeja ecológica.", image: "https://images.unsplash.com/photo-1594315638165-27a3f5a2e58a?w=400&h=500&fit=crop", featured: true },
];

export default function App() {
  const [view, setView] = useState('links'); 
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [tempImage, setTempImage] = useState("");
  const fileInputRef = useRef(null);

  const addToCart = (product) => {
    setCart(curr => {
      const existing = curr.find(item => item.id === product.id);
      if (existing) return curr.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...curr, { ...product, qty: 1 }];
    });
    setSelectedProduct(null); 
  };

  const updateQty = (id, delta) => {
    setCart(curr => curr.map(item => item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item).filter(item => item.qty > 0));
  };

  const handleCheckout = () => {
    const total = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
    const message = `🍒 *CHERRY SMOKE SHOP*\n\n` + 
      cart.map(item => `• ${item.name} (x${item.qty})`).join('\n') +
      `\n\n💰 *TOTAL: $${total.toLocaleString()}*`;
    window.open(`https://wa.me/573000000000?text=${encodeURIComponent(message)}`, '_blank');
    setCart([]);
    setIsCartOpen(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setTempImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const addCategory = () => {
    if (newCategoryName && !categories.includes(newCategoryName)) {
      setCategories([...categories, newCategoryName]);
      setNewCategoryName("");
    }
  };

  const removeCategory = (name) => {
    setCategories(categories.filter(c => c !== name));
  };

  const saveProduct = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const productData = {
      id: editingProduct?.id || Date.now(),
      name: formData.get('name'),
      price: parseInt(formData.get('price')),
      category: formData.get('category'),
      description: formData.get('description'),
      image: tempImage || editingProduct?.image || "https://images.unsplash.com/photo-1610444355523-d3434680879d?w=400&h=500&fit=crop",
      featured: formData.get('featured') === 'on'
    };
    if (editingProduct) setProducts(products.map(p => p.id === editingProduct.id ? productData : p));
    else setProducts([productData, ...products]);
    setEditingProduct(null);
    setTempImage("");
    e.target.reset();
  };

  const scrollToCategory = (id) => {
    const element = document.getElementById(`cat-${id}`);
    if (element) {
      const headerOffset = 130; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen text-zinc-100 font-sans selection:bg-red-500/30 overflow-x-hidden">
      <FullPageCherryBackground />

      {/* VISTA: ENLACES PRINCIPALES */}
      {view === 'links' && (
        <div className="relative z-20 max-w-md mx-auto px-6 pt-20 pb-10 flex flex-col items-center min-h-screen">
          <button onClick={() => setView('admin')} className="absolute top-4 right-4 p-2 text-zinc-800 hover:text-red-600 transition-colors">
            <Settings size={18} />
          </button>
          
          <div className="relative w-28 h-28 mb-6 flex items-center justify-center">
             <div className="absolute inset-0 bg-red-600 rounded-full blur-xl opacity-20 animate-pulse" />
             <div className="relative w-full h-full bg-black rounded-full border-2 border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.3)] overflow-hidden flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1528821128474-27f9e7765c0c?w=200&h=200&fit=crop" 
                  alt="Cherry Logo" 
                  className="w-[85%] h-[85%] object-cover rounded-full"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <div style={{display: 'none'}} className="text-4xl font-black text-red-600 tracking-tighter">🍒</div>
             </div>
          </div>
          
          <h1 className="text-2xl font-black tracking-tighter mb-1 uppercase text-center text-white drop-shadow-md">CHERRY SMOKE SHOP</h1>
          <p className="text-zinc-500 text-center text-[10px] mb-2 font-medium tracking-widest">PREMIUM SMOKING CULTURE</p>
          
          <div className="mb-10 flex items-center gap-2">
            <MapPin size={12} className="text-red-600" />
            <span className="text-sm font-black tracking-[0.2em] text-red-600 uppercase italic drop-shadow-[0_0_8px_rgba(220,38,38,0.6)]">
              ZARZAL VALLE
            </span>
          </div>

          <div className="w-full space-y-3">
            <button onClick={() => setView('catalog')} className="w-full flex items-center p-4 bg-red-600 text-white rounded-xl font-black transition-all active:scale-95 shadow-lg shadow-red-900/30">
              <Flame className="mr-3" size={20} />
              <span className="flex-1 text-left uppercase tracking-widest text-[11px]">Ver Catálogo</span>
              <ChevronRight size={18} />
            </button>
            
            <button onClick={() => { setView('catalog'); setIsCartOpen(true); }} className="w-full flex items-center p-4 bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-xl font-bold hover:border-red-500/50 transition-all active:scale-95">
              <ShoppingBag className="mr-3 text-red-500" size={20} />
              <span className="flex-1 text-left uppercase tracking-widest text-[11px]">Hacer Pedido</span>
            </button>

            <a 
              href="https://www.instagram.com/cherrysmokeshop_laz?igsh=aWIxNmwwZ25sc3Z2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full flex items-center p-4 bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-xl font-bold hover:border-red-500/30 transition-all active:scale-95 group"
            >
              <div className="mr-3 p-1.5 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-lg">
                <Instagram size={18} className="text-white" />
              </div>
              <span className="flex-1 text-left uppercase tracking-widest text-[11px]">Instagram</span>
              <div className="text-[8px] font-black uppercase text-zinc-500 group-hover:text-white transition-colors">Seguir</div>
            </a>
          </div>
        </div>
      )}

      {/* VISTA: CATÁLOGO */}
      {view === 'catalog' && (
        <div className="relative z-20 max-w-2xl mx-auto min-h-screen pb-24">
          <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-zinc-900">
            <header className="px-4 py-4 flex items-center justify-between">
              <button onClick={() => setView('links')} className="p-2 text-zinc-400"><ArrowLeft size={20} /></button>
              
              <h2 className="text-2xl font-black tracking-[0.3em] text-red-600 uppercase italic drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
                CHERRY
              </h2>

              <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-zinc-300">
                <ShoppingBag size={20} />
                {cart.length > 0 && (
                  <span className="absolute top-1 right-1 bg-red-600 text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                    {cart.reduce((a,b)=>a+b.qty,0)}
                  </span>
                )}
              </button>
            </header>

            <div className="px-4 pb-4 overflow-x-auto no-scrollbar flex items-center gap-2">
              {categories.map((cat, idx) => (
                <button 
                  key={cat} 
                  onClick={() => scrollToCategory(idx)}
                  className="whitespace-nowrap px-4 py-1.5 bg-zinc-900/60 border border-zinc-800 rounded-full text-[9px] font-black uppercase tracking-widest text-zinc-400 active:bg-red-600 active:text-white active:border-red-600 transition-all"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="px-3 py-6">
            {categories.map((cat, idx) => (
              <section key={cat} id={`cat-${idx}`} className="mb-10">
                <div className="flex items-center gap-3 mb-4 px-1">
                  <h3 className="text-[10px] font-black tracking-widest text-zinc-100 uppercase">{cat}</h3>
                  <div className="flex-1 h-[1px] bg-zinc-800/50" />
                </div>
                
                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  {products.filter(p => p.category === cat).map(product => (
                    <div key={product.id} className="group" onClick={() => setSelectedProduct(product)}>
                      <div className="aspect-[4/5] bg-zinc-900/40 backdrop-blur-sm rounded-xl overflow-hidden mb-2 relative border border-zinc-800/50 active:border-red-600/50 transition-all cursor-pointer">
                        <img src={product.image} className="w-full h-full object-cover opacity-90" alt={product.name} />
                        {product.featured && (
                          <div className="absolute top-1 left-1 bg-red-600 text-[7px] font-black px-1.5 py-0.5 rounded uppercase">TOP</div>
                        )}
                      </div>
                      <h4 className="font-bold text-[9px] uppercase leading-tight text-zinc-400 line-clamp-1">{product.name}</h4>
                      <p className="text-red-600 text-[10px] font-black mt-0.5">${(product.price / 1000).toFixed(0)}k</p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* MODAL DETALLE */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" onClick={() => setSelectedProduct(null)} />
          <div className="relative w-full max-sm bg-zinc-900/90 backdrop-blur-md rounded-[2.5rem] border border-zinc-800/50 overflow-hidden animate-in fade-in zoom-in-95 duration-300 shadow-2xl">
            <button 
              onClick={() => setSelectedProduct(null)} 
              className="absolute top-5 right-5 z-20 p-2 bg-black/40 text-white rounded-full backdrop-blur-md border border-white/10"
            >
              <X size={18} />
            </button>
            <div className="flex flex-col">
              <div className="aspect-square w-full relative">
                <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-900 to-transparent" />
              </div>
              <div className="p-6 -mt-6 relative z-10">
                <span className="text-[9px] font-black text-red-500 uppercase tracking-[0.2em]">{selectedProduct.category}</span>
                <h2 className="text-xl font-black uppercase mt-1 tracking-tight text-white leading-tight">{selectedProduct.name}</h2>
                <p className="text-zinc-400 text-[11px] mt-3 leading-relaxed font-medium">
                  {selectedProduct.description}
                </p>
                <div className="mt-8 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest">Precio</span>
                    <span className="text-2xl font-black text-white tracking-tighter">${selectedProduct.price.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(selectedProduct)} 
                    className="flex-1 bg-red-600 text-white py-4 rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-lg shadow-red-900/20 active:scale-95 transition-transform"
                  >
                    Agregar a Bolsa
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VISTA ADMIN */}
      {view === 'admin' && (
        <div className="relative z-20 max-w-md mx-auto min-h-screen p-4 pb-20">
          {!isAuth ? (
            <div className="h-[70vh] flex flex-col items-center justify-center text-center">
              <div className="bg-zinc-900/50 backdrop-blur-xl p-8 rounded-3xl border border-zinc-800 w-full">
                <Settings className="text-red-600 mx-auto mb-4" size={32} />
                <h2 className="text-sm font-black mb-6 uppercase tracking-widest text-zinc-300">Acceso Admin</h2>
                <input type="password" placeholder="PIN" className="bg-black border border-zinc-800 p-4 rounded-xl mb-6 w-full text-center focus:border-red-600 outline-none text-xl font-black" onChange={(e) => e.target.value === "1234" && setIsAuth(true)} />
                <button onClick={() => setView('links')} className="text-zinc-600 text-[10px] font-black uppercase hover:text-white transition-colors">Cancelar</button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
               <div className="flex items-center justify-between mt-4">
                <button onClick={() => setView('links')} className="text-[10px] font-black text-zinc-500 uppercase">Volver</button>
                <h2 className="text-sm font-black text-red-600 uppercase italic">Admin Panel</h2>
              </div>

              <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-800 space-y-4">
                <h3 className="text-[9px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                  <Layers size={14} /> Gestionar Categorías
                </h3>
                <div className="flex gap-2">
                  <input value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="Nueva categoría..." className="flex-1 bg-black/50 border border-zinc-800 p-3 rounded-lg text-sm outline-none focus:border-red-600 text-white" />
                  <button onClick={addCategory} className="bg-red-600 text-white p-3 rounded-lg"><PlusCircle size={20}/></button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map(c => (
                    <div key={c} className="bg-black/50 border border-zinc-800 pl-3 pr-1 py-1 rounded-full flex items-center gap-2">
                      <span className="text-[9px] font-bold text-zinc-400">{c}</span>
                      <button onClick={() => removeCategory(c)} className="p-1 text-zinc-600 hover:text-red-500"><X size={12}/></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-800 space-y-4">
                <h3 className="text-[9px] font-black uppercase text-zinc-500 tracking-widest flex items-center gap-2">
                  <PlusCircle size={14} /> {editingProduct ? 'Editar' : 'Añadir'} Producto
                </h3>
                <form onSubmit={saveProduct} className="space-y-4">
                  <input name="name" defaultValue={editingProduct?.name} placeholder="Nombre Producto" required className="w-full bg-black/50 border border-zinc-800 p-3 rounded-lg text-sm outline-none focus:border-red-600 text-white" />
                  <div className="grid grid-cols-2 gap-3">
                    <input name="price" type="number" defaultValue={editingProduct?.price} placeholder="Precio" required className="w-full bg-black/50 border border-zinc-800 p-3 rounded-lg text-sm outline-none text-white" />
                    <select name="category" defaultValue={editingProduct?.category} className="w-full bg-black/50 border border-zinc-800 p-3 rounded-lg text-sm text-white">
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <textarea name="description" defaultValue={editingProduct?.description} placeholder="Descripción..." className="w-full bg-black/50 border border-zinc-800 p-3 rounded-lg text-sm outline-none h-20 text-white" />
                  
                  <div onClick={() => fileInputRef.current.click()} className="border-2 border-dashed border-zinc-800 rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer hover:border-red-600 transition-colors relative min-h-[100px]">
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    {(tempImage || editingProduct?.image) ? <img src={tempImage || editingProduct?.image} className="w-16 h-16 object-cover rounded-lg" /> : <Upload size={20} className="text-zinc-600" />}
                    <span className="text-[9px] font-black uppercase text-zinc-600 mt-2">Imagen</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" name="featured" defaultChecked={editingProduct?.featured} className="accent-red-600" />
                      <span className="text-[9px] font-black uppercase text-zinc-500">Destacado</span>
                    </label>
                    <button type="submit" className="bg-red-600 text-white px-8 py-3 rounded-xl font-black uppercase text-[10px]">Guardar</button>
                  </div>
                </form>
              </div>

              <div className="space-y-2">
                {products.map(p => (
                  <div key={p.id} className="bg-zinc-900/20 p-3 rounded-xl flex items-center gap-3 border border-zinc-800">
                    <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[9px] font-black uppercase truncate text-white">{p.name}</h4>
                      <p className="text-[8px] text-zinc-600 font-bold tracking-wider">${p.price.toLocaleString()} · {p.category}</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => setEditingProduct(p)} className="p-2 text-zinc-500 hover:text-white"><Edit2 size={14}/></button>
                      <button onClick={() => setProducts(products.filter(pr => pr.id !== p.id))} className="p-2 text-zinc-500 hover:text-red-500"><Trash2 size={14}/></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* CARRITO MÓVIL */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-sm bg-[#050505] h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300 border-l border-zinc-900">
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
              <h2 className="text-sm font-black uppercase tracking-tighter text-white">Bolsa Cherry</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-zinc-500"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <img src={item.image} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[9px] font-black uppercase text-zinc-400 truncate">{item.name}</h4>
                    <p className="text-[10px] text-red-600 font-black">${item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center bg-zinc-950 rounded-lg border border-zinc-800">
                    <button onClick={() => updateQty(item.id, -1)} className="px-2 py-1 text-white"><Minus size={12}/></button>
                    <span className="w-4 text-center text-[10px] font-black text-white">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="px-2 py-1 text-white"><Plus size={12}/></button>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="p-6 bg-zinc-900/30 border-t border-zinc-900">
                <div className="flex justify-between mb-6 items-end">
                  <span className="text-[8px] text-zinc-600 font-black uppercase tracking-widest">Total</span>
                  <span className="text-2xl font-black tracking-tighter text-white">${cart.reduce((a,b)=>a+(b.price*b.qty),0).toLocaleString()}</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-[#25D366] text-white py-4 rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2">
                   Enviar Pedido WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CARRITO FLOTANTE MÓVIL */}
      {view === 'catalog' && !isCartOpen && cart.length > 0 && (
        <button onClick={() => setIsCartOpen(true)} className="fixed bottom-6 right-6 bg-red-600 text-white w-14 h-14 rounded-full font-black shadow-2xl z-[45] flex items-center justify-center animate-bounce">
           <ShoppingBag size={20} />
           <span className="absolute -top-1 -right-1 bg-white text-red-600 text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-red-600">
            {cart.reduce((a,b)=>a+b.qty,0)}
           </span>
        </button>
      )}

      <style>{`
        @keyframes cherry-float-anim {
          0% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, 50px) rotate(10deg); }
          66% { transform: translate(-20px, 80px) rotate(-10deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
        
        .animate-cherry-float {
          animation: cherry-float-anim linear infinite;
          will-change: transform;
        }

        .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        body { background: #020202; position: relative; }
      `}</style>
    </div>
  );
}
