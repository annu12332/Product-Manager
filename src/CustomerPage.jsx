import React, { useState } from 'react';
import { Search, Plus, Phone, MapPin, Edit2, Trash2, X, ArrowLeft, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerPage = () => {
    // ১. প্রাথমিক ডেটাতে price যোগ করা হয়েছে
    const [customers, setCustomers] = useState([
        { id: 1, name: 'VMV BUKIT BINTANG', phone: '0169285586', address: 'N/A', email: 'N/A', price: 0 },
        { id: 2, name: 'Outlet Sales', phone: 'N/A', address: 'N/A', email: 'N/A', price: 0 },
        { id: 3, name: 'Outside Sales', phone: 'N/A', address: 'N/A', email: 'N/A', price: 0 },
        { id: 4, name: 'ALI', phone: '+60174285586', address: 'N/A', email: 'ali@gmail.com', price: 150 },
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    // ২. newCustomer স্টেটে price যোগ করা হয়েছে
    const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', address: '', email: '', price: '' });

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone.includes(searchTerm)
    );

    const handleAddCustomer = (e) => {
        e.preventDefault();
        
        const customerToAdd = {
            id: Date.now(), 
            name: newCustomer.name.trim() === '' ? 'Walk-in Customer' : newCustomer.name,
            phone: newCustomer.phone.trim() === '' ? 'N/A' : newCustomer.phone,
            address: newCustomer.address.trim() === '' ? 'N/A' : newCustomer.address,
            email: newCustomer.email.trim() === '' ? 'N/A' : newCustomer.email,
            // ৩. প্রাইস হ্যান্ডলিং
            price: parseFloat(newCustomer.price) || 0,
        };

        setCustomers([...customers, customerToAdd]);
        setNewCustomer({ name: '', phone: '', address: '', email: '', price: '' });
        setShowAddModal(false);
    };

    return (
        <div className="bg-slate-50 min-h-screen font-sans">
            
            <div className="sticky top-0 z-20 bg-white shadow-sm border-b border-slate-100">
                <div className="p-4 flex items-center justify-between">
                    <div className='flex items-center gap-3'>
                        <Link to="/" className="p-2 rounded-full hover:bg-slate-100 transition text-slate-600">
                            <ArrowLeft size={22} />
                        </Link>
                        <h1 className="text-xl font-bold text-slate-800">Customer List</h1>
                    </div>
                    
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center justify-center gap-2 bg-violet-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-violet-800 transition active:scale-95 text-sm"
                    >
                        <Plus size={18} />
                        <span className='hidden sm:inline'>Add New Customer</span>
                    </button>
                </div>
                
                <div className="p-4 pt-0">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-violet-500 outline-none transition-all"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="p-4">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">

                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-800 text-white">
                                <tr>
                                    <th className="px-6 py-3 font-semibold">SL</th>
                                    <th className="px-6 py-3 font-semibold">Name</th>
                                    <th className="px-6 py-3 font-semibold">Phone</th>
                                    <th className="px-6 py-3 font-semibold">Address</th>
                                    <th className="px-6 py-3 font-semibold">Email</th>
                                    <th className="px-6 py-3 font-semibold">Price</th> {/* ৪. হেডার যোগ */}
                                    <th className="px-6 py-3 text-center font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {filteredCustomers.map((customer, index) => (
                                    <tr key={customer.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-3 text-slate-700">{index + 1}</td>
                                        <td className="px-6 py-3 font-medium text-slate-900">{customer.name}</td>
                                        <td className="px-6 py-3 text-slate-600">{customer.phone}</td>
                                        <td className="px-6 py-3 text-slate-600">{customer.address}</td>
                                        <td className="px-6 py-3 text-slate-600">{customer.email}</td>
                                        <td className="px-6 py-3 font-semibold text-violet-700">৳{customer.price.toFixed(2)}</td> {/* ৫. প্রাইস প্রদর্শন */}
                                        <td className="px-6 py-3">
                                            <div className="flex justify-center gap-2">
                                                <button className="flex items-center gap-1 px-3 py-1 text-xs text-white bg-violet-600 rounded hover:bg-violet-700 transition">
                                                    <Edit2 size={14} /> Edit
                                                </button>
                                                <button className="flex items-center gap-1 px-3 py-1 text-xs text-white bg-red-600 rounded hover:bg-red-700 transition">
                                                    <Trash2 size={14} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="md:hidden divide-y divide-slate-200">
                        {filteredCustomers.map(customer => (
                            <div key={customer.id} className="p-4 space-y-2 hover:bg-slate-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-slate-900 text-base">{customer.name}</h3>
                                    <div className="flex gap-2">
                                        <button className="p-2 text-white bg-violet-600 rounded"><Edit2 size={16} /></button>
                                        <button className="p-2 text-white bg-red-600 rounded"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                                <div className="text-sm text-slate-600 flex items-center gap-2">
                                    <Phone size={14} className='text-slate-400' /> {customer.phone}
                                </div>
                                <div className="text-sm text-slate-600 flex items-center gap-2">
                                    <MapPin size={14} className='text-slate-400' /> {customer.address}
                                </div>
                                {/* ৬. মোবাইল ভিউতে প্রাইস */}
                                <div className="text-sm font-semibold text-violet-700 flex items-center gap-2 pt-1">
                                    <DollarSign size={14} /> Price: ৳{customer.price.toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showAddModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex justify-center items-center p-4" onClick={() => setShowAddModal(false)}>
                    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-5 pb-3 border-b">
                            <h2 className="text-xl font-bold text-slate-900">Add New Customer</h2>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAddCustomer} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter customer name" 
                                    className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-1 focus:ring-violet-500 outline-none" 
                                    value={newCustomer.name}
                                    onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                                <input 
                                    type="tel" 
                                    placeholder="Enter phone number" 
                                    className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-1 focus:ring-violet-500 outline-none" 
                                    value={newCustomer.phone}
                                    onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                                <input 
                                    type="text" 
                                    placeholder="Enter address" 
                                    className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-1 focus:ring-violet-500 outline-none" 
                                    value={newCustomer.address}
                                    onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input 
                                    type="email" 
                                    placeholder="Enter email address" 
                                    className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-1 focus:ring-violet-500 outline-none" 
                                    value={newCustomer.email}
                                    onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                                />
                            </div>
                            {/* ৭. প্রাইস ইনপুট ফিল্ড */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Price</label>
                                <input 
                                    type="number" 
                                    placeholder="Enter price" 
                                    className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-1 focus:ring-violet-500 outline-none" 
                                    value={newCustomer.price}
                                    onChange={(e) => setNewCustomer({...newCustomer, price: e.target.value})}
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t mt-6">
                                <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 bg-white text-slate-700 border border-slate-300 rounded-md font-semibold hover:bg-slate-50 transition">Close</button>
                                <button type="submit" className="px-5 py-2.5 bg-violet-700 text-white rounded-md font-semibold hover:bg-violet-800 transition">Save Customer</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerPage;