import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Plus, Minus, Trash2, X, Users, Weight } from 'lucide-react';
import { Link } from 'react-router-dom';
import productData from '../public/products.json';

const MobilePOS = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [cart, setCart] = useState([]);
    const [showCartDrawer, setShowCartDrawer] = useState(false);
    const [discountPercent, setDiscountPercent] = useState(0);

    const categories = ['All', ...new Set(productData.map(p => p.category))];

    const filteredProducts = useMemo(() => {
        return productData.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevCart, { ...product, quantity: 1, weight: product.weight || 0 }];
            }
        });
    };

    const decreaseFromCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem && existingItem.quantity > 1) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
                );
            } else {
                return prevCart.filter((item) => item.id !== product.id);
            }
        });
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    const totalWeight = useMemo(() => {
        return cart.reduce((sum, item) => sum + (item.weight * item.quantity), 0);
    }, [cart]);

    const subtotal = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cart]);

    const discountAmount = useMemo(() => {
        return (subtotal * discountPercent) / 100;
    }, [subtotal, discountPercent]);

    const grandTotal = subtotal - discountAmount;

    const totalItemsInCart = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    }, [cart]);

    const getProductQuantity = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-24 font-sans text-slate-900">

            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-100">
                <div className="p-4 pb-2 flex items-center justify-between">
                    <h1 className="text-xl font-black text-slate-950 tracking-wider">
                        MIXED<span className="text-violet-600"> SWEETS</span>
                    </h1>

                    <div className='flex gap-2 items-center'>
                        <Link to="/customers" className="p-2 rounded-full hover:bg-slate-100 transition text-slate-500 hover:text-violet-600">
                            <Users size={22} />
                        </Link>

                        <button
                            onClick={() => setShowCartDrawer(true)}
                            className="relative p-2 rounded-full hover:bg-slate-100 transition"
                        >
                            <ShoppingCart size={24} className="text-slate-600" />
                            {totalItemsInCart > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                    {totalItemsInCart}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
                <div className="p-4 pt-0">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search sweets..."
                            value={searchTerm}
                            className="w-full pl-10 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-300 outline-none transition-all text-slate-900 placeholder-slate-400"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex gap-2 overflow-x-auto no-scrollbar p-4 pt-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${selectedCategory === cat
                                    ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-violet-300'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <div className="p-3 sm:px-6 md:px-10 lg:px-20 xl:px-32">
                <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => {
                            const quantityInCart = getProductQuantity(product.id);
                            return (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm flex flex-col hover:border-violet-200 transition-all duration-300 hover:shadow-lg hover:shadow-violet-100/50"
                            >
                                <div className="relative h-20 sm:h-28 bg-slate-100">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                        // সমস্যা সমাধান ১: লোকাল 'no image.png' ব্যবহার করা হয়েছে
                                        onError={(e) => { e.target.src = '/images/no image.png'; }}
                                    />
                                    {quantityInCart > 0 && (
                                        <span className="absolute top-2 right-2 bg-violet-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                            {quantityInCart}
                                        </span>
                                    )}
                                </div>

                                <div className="p-2 sm:p-3 flex-grow flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-[10px] sm:text-xs leading-tight uppercase truncate">
                                            {product.name}
                                        </h3>
                                    </div>

                                    <div className="mt-2 sm:mt-3 flex flex-col items-center gap-2">
                                        <span className="text-violet-600 font-extrabold text-xs sm:text-sm">৳{product.price}</span>
                                        
                                        <div className="flex items-center gap-1 w-full">
                                            <button
                                                onClick={() => decreaseFromCart(product)}
                                                className="flex-1 bg-slate-100 text-slate-700 p-1.5 sm:p-2 rounded-lg active:bg-slate-200 transition-colors flex justify-center"
                                            >
                                                <Minus size={14} sm:size={16} strokeWidth={3} />
                                            </button>
                                            
                                            <button
                                                onClick={() => addToCart(product)}
                                                className="flex-1 bg-slate-800 text-white p-1.5 sm:p-2 rounded-lg shadow-sm active:bg-slate-950 transition-colors flex justify-center"
                                            >
                                                <Plus size={14} sm:size={16} strokeWidth={3} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )})
                    ) : (
                        <div className="col-span-full py-10 text-center text-slate-400 text-sm">
                            No products found.
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Bar: Price & Dynamic Weight */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-100 shadow-[0_-10px_20px_rgba(0,0,0,0.03)] z-10">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <button onClick={() => setShowCartDrawer(true)} className="flex items-center gap-3">
                        <div className="relative bg-slate-100 p-3 rounded-2xl border border-slate-200">
                            <ShoppingCart size={22} className="text-violet-600" />
                            {totalItemsInCart > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                    {totalItemsInCart}
                                </span>
                            )}
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Subtotal</p>
                            <p className="text-xl font-black text-slate-950">৳ {subtotal.toFixed(2)}</p>
                            
                            <p className="text-xs text-violet-700 font-bold flex items-center gap-1">
                                <Weight size={12} /> {totalWeight.toFixed(2)} kg
                            </p>
                        </div>
                    </button>

                    <button onClick={() => setShowCartDrawer(true)} className="bg-purple-700 hover:bg-purple-900 text-white px-6 py-3.5 rounded-2xl font-black shadow-lg shadow-purple-200 transition-all active:scale-95 tracking-wide">
                        Proceed
                    </button>
                </div>
            </div>

            {/* Cart Drawer */}
            {showCartDrawer && (
                <div className="fixed inset-0 bg-black/40 z-30 flex items-end justify-center backdrop-blur-sm" onClick={() => setShowCartDrawer(false)}>
                    <div className="bg-white border-t border-slate-100 w-full max-w-lg rounded-t-3xl p-6 h-[90vh] flex flex-col overflow-hidden animate-slide-up" onClick={(e) => e.stopPropagation()}>
                        
                        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 flex-shrink-0 cursor-pointer" onClick={() => setShowCartDrawer(false)}></div>
                        
                        <div className="flex items-center justify-between mb-6 flex-shrink-0">
                            <h2 className="text-2xl font-black text-slate-950">Current Order ({totalItemsInCart})</h2>
                            <div className='flex gap-2 items-center'>
                                {cart.length > 0 && (
                                    <button onClick={clearCart} className='p-2 rounded-lg bg-slate-100 text-red-500 hover:bg-red-50'>
                                        <Trash2 size={20} />
                                    </button>
                                )}
                                <button onClick={() => setShowCartDrawer(false)} className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200">
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-grow overflow-y-auto no-scrollbar space-y-4 pr-1">
                            {cart.length > 0 ? (
                                cart.map(item => (
                                    <div key={item.id} className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" 
                                        // সমস্যা সমাধান ১: লোকাল 'no image.png' ব্যবহার করা হয়েছে
                                        onError={(e) => { e.target.src = '/images/no image.png'; }} />
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-slate-900 text-sm truncate uppercase">{item.name}</h4>
                                            <p className="text-violet-600 font-extrabold text-xs">৳{item.price}</p>
                                            <p className="text-xs text-slate-500">{item.weight} kg x {item.quantity}</p>
                                        </div>
                                        
                                        <div className="flex items-center gap-2.5 bg-white p-1 rounded-full border border-slate-100 flex-shrink-0">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center bg-slate-100 text-slate-600 rounded-full active:scale-95">
                                                <Minus size={16} />
                                            </button>
                                            <span className="font-bold text-base w-6 text-center text-slate-950">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center bg-slate-800 text-white rounded-full active:scale-95">
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        
                                        <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-400 hover:text-red-500 active:scale-95 transition">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-slate-400 py-10">Cart is empty.</div>
                            )}
                        </div>

                        {/* Cart Bottom Summary */}
                        <div className="mt-6 space-y-4 text-sm border-t border-slate-100 pt-6 flex-shrink-0">
                            
                            <div className="flex justify-between text-slate-600 font-medium">
                                <span className='flex items-center gap-1.5'><Weight size={16}/> Total Weight:</span>
                                <span className="font-semibold text-slate-900">{totalWeight.toFixed(2)} KG</span>
                            </div>

                            <div className="flex justify-between text-slate-600 font-medium">
                                <span>Sub Total:</span>
                                <span className="font-semibold text-slate-900">৳ {subtotal.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between items-center text-slate-600 font-medium">
                                <span>Discount (%):</span>
                                <input
                                    type="number"
                                    value={discountPercent}
                                    className="w-20 text-right border border-slate-200 rounded-lg p-2 focus:ring-1 focus:ring-violet-300 outline-none"
                                    onChange={(e) => setDiscountPercent(parseFloat(e.target.value) || 0)}
                                />
                            </div>

                            <div className="bg-slate-100 p-4 rounded-2xl flex justify-between items-center text-lg font-black border border-slate-200">
                                <span className="text-slate-950">Grand Total:</span>
                                <span className="text-violet-600">৳ {grandTotal.toFixed(2)}</span>
                            </div>

                            <div className='grid grid-cols-2 gap-3 mt-5'>
                                <button onClick={() => setShowCartDrawer(false)} className='w-full py-3.5 bg-slate-100 text-slate-700 rounded-2xl font-bold active:scale-95 transition hover:bg-slate-200'>Continue</button>
                                <button className={`w-full py-3.5 text-white rounded-2xl font-black active:scale-95 transition ${cart.length > 0 ? 'bg-purple-700 shadow-lg shadow-purple-200' : 'bg-slate-300 cursor-not-allowed'}`} disabled={cart.length === 0}>Confirm Sale</button>
                            </div>
                        </div>

                    </div>
                </div>
            )}
            
            <style jsx="true">{`
                @keyframes slide-up {
                    from { transform: translateY(100%); }
                    to { transform: translateY(0); }
                }
                .animate-slide-up {
                    animation: slide-up 0.3s ease-out;
                }
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default MobilePOS;