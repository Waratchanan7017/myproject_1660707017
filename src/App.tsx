import { useState } from 'react'

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'

// ======= TYPES =======

interface Product {

  id: number

  name: string

  price: number

  quantity: number

}

// ======= CUSTOM HOOK =======

function useInventory() {

  const [products, setProducts] = useState<Product[]>([

    { id: 1, name: 'Velvet Matte Lipstick', price: 299, quantity: 5 },

    { id: 2, name: 'Long-Lasting Oil Control Foundation', price: 450, quantity: 0 },

    { id: 3, name: 'Professional Eyeshadow Palette', price: 990, quantity: 12 },

  ])

  const addProduct = (name: string, price: number, quantity: number) => {

    setProducts(prev => [...prev, { id: Date.now(), name, price, quantity }])

  }

  const updateQuantity = (id: number, delta: number) => {

    setProducts(prev =>

      prev.map(p => p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p)

    )

  }

  const deleteProduct = (id: number) => {

    setProducts(prev => prev.filter(p => p.id !== id))

  }

  return { products, addProduct, updateQuantity, deleteProduct }

}

// ======= NAV =======

function Nav() {

  const location = useLocation()

  return (
<nav className="bg-slate-900 border-b border-indigo-900 px-6 py-4 flex items-center justify-between">
<span className="text-white font-bold text-lg">📦 StockSys</span>
<div className="flex gap-4">
<Link to="/" className={`px-4 py-2 rounded-lg text-sm font-medium transition ${location.pathname === '/' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>

          Dashboard
</Link>
<Link to="/products" className={`px-4 py-2 rounded-lg text-sm font-medium transition ${location.pathname === '/products' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>

          สินค้า
</Link>
</div>
</nav>

  )

}

// ======= DASHBOARD =======

function Dashboard({ products }: { products: Product[] }) {

  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0)

  const outOfStock = products.filter(p => p.quantity === 0).length

  return (
<div className="p-8 max-w-4xl mx-auto">
<h1 className="text-2xl font-bold text-white mb-6">ภาพรวมสต๊อก</h1>
<div className="grid grid-cols-3 gap-4 mb-8">
<div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
<div className="text-slate-400 text-sm mb-1">ชนิดสินค้าทั้งหมด</div>
<div className="text-3xl font-bold text-indigo-400">{products.length}</div>
<div className="text-slate-500 text-xs mt-1">รายการ</div>
</div>
<div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
<div className="text-slate-400 text-sm mb-1">มูลค่าสต๊อกรวม</div>
<div className="text-3xl font-bold text-emerald-400">฿{totalValue.toLocaleString()}</div>
<div className="text-slate-500 text-xs mt-1">บาท</div>
</div>
<div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
<div className="text-slate-400 text-sm mb-1">สินค้าหมด</div>
<div className="text-3xl font-bold text-red-400">{outOfStock}</div>
<div className="text-slate-500 text-xs mt-1">รายการ</div>
</div>
</div>
</div>

  )

}

// ======= PRODUCTS =======

function Products({ products, addProduct, updateQuantity, deleteProduct }: {

  products: Product[]

  addProduct: (name: string, price: number, quantity: number) => void

  updateQuantity: (id: number, delta: number) => void

  deleteProduct: (id: number) => void

}) {

  const [name, setName] = useState('')

  const [price, setPrice] = useState('')

  const [qty, setQty] = useState('')

  const [search, setSearch] = useState('')

  const filtered = products.filter(p =>

    p.name.toLowerCase().includes(search.toLowerCase())

  )

  const handleAdd = () => {

    if (!name || !price) return

    addProduct(name, Number(price), Number(qty) || 0)

    setName(''); setPrice(''); setQty('')

  }

  return (
<div className="p-8 max-w-4xl mx-auto">
<h1 className="text-2xl font-bold text-white mb-6">จัดการสินค้า</h1>

      {/* Form */}
<div className="bg-slate-800 rounded-xl p-5 border border-slate-700 mb-6">
<div className="grid grid-cols-4 gap-3">
<input className="bg-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none col-span-2" placeholder="ชื่อสินค้า" value={name} onChange={e => setName(e.target.value)} />
<input className="bg-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none" placeholder="ราคา" type="number" value={price} onChange={e => setPrice(e.target.value)} />
<input className="bg-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none" placeholder="จำนวน" type="number" value={qty} onChange={e => setQty(e.target.value)} />
</div>
<button onClick={handleAdd} className="mt-3 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition">

          + เพิ่มสินค้า
</button>
</div>

      {/* Search */}
<input className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm outline-none mb-4" placeholder="🔍 ค้นหาสินค้า..." value={search} onChange={e => setSearch(e.target.value)} />

      {/* List */}
<div className="flex flex-col gap-3">

        {filtered.map(p => (
<div key={p.id} className={`rounded-xl p-4 border flex items-center gap-4 ${p.quantity === 0 ? 'bg-red-950 border-red-800' : 'bg-slate-800 border-slate-700'}`}>
<div className="flex-1">
<div className="flex items-center gap-2">
<span className="text-white font-medium">{p.name}</span>

                {p.quantity === 0 && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">สินค้าหมด</span>}
</div>
<div className="text-slate-400 text-sm mt-0.5">฿{p.price.toLocaleString()} / ชิ้น</div>
</div>
<div className="flex items-center gap-2">
<button onClick={() => updateQuantity(p.id, -1)} className="w-8 h-8 bg-slate-700 hover:bg-red-800 text-white rounded-lg font-bold transition">−</button>
<span className={`w-10 text-center font-bold ${p.quantity === 0 ? 'text-red-400' : 'text-white'}`}>{p.quantity}</span>
<button onClick={() => updateQuantity(p.id, 1)} className="w-8 h-8 bg-slate-700 hover:bg-emerald-800 text-white rounded-lg font-bold transition">+</button>
</div>
<button onClick={() => deleteProduct(p.id)} className="text-slate-500 hover:text-red-400 transition text-lg">🗑</button>
</div>

        ))}
</div>
</div>

  )

}

// ======= APP =======

export default function App() {

  const { products, addProduct, updateQuantity, deleteProduct } = useInventory()

  return (
<BrowserRouter>
<div className="min-h-screen bg-slate-950">
<Nav />
<Routes>
<Route path="/" element={<Dashboard products={products} />} />
<Route path="/products" element={
<Products products={products} addProduct={addProduct} updateQuantity={updateQuantity} deleteProduct={deleteProduct} />

          } />
</Routes>
</div>
</BrowserRouter>

  )

}
 