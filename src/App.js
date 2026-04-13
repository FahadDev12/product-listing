import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Nike Air Max",
    price: 5000,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
  },
  {
    id: 2,
    name: "Adidas Ultra Boost",
    price: 4500,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300",
  },
  {
    id: 3,
    name: "Samsung Galaxy S23",
    price: 45000,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300",
  },
  {
    id: 4,
    name: "iPhone 14 Pro",
    price: 150000,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?w=300",
  },
  {
    id: 5,
    name: "HP Pavilion Laptop",
    price: 80000,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300",
  },
  {
    id: 6,
    name: "Dell XPS 15",
    price: 90000,
    category: "Laptops",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300",
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    price: 35000,
    category: "Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
  },
  {
    id: 8,
    name: "AirPods Pro",
    price: 45000,
    category: "Headphones",
    image: "https://images.unsplash.com/photo-1606741965326-cb990ae01bb2?w=300",
  },
  {
    id: 9,
    name: "Apple Watch Series 8",
    price: 55000,
    category: "Watches",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300",
  },
  {
    id: 10,
    name: "Samsung Galaxy Watch",
    price: 35000,
    category: "Watches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
  },
  {
    id: 11,
    name: "Canon EOS R50",
    price: 120000,
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300",
  },
  {
    id: 12,
    name: "Sony Alpha A7",
    price: 200000,
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300",
  },
  {
    id: 13,
    name: "Nike Dri-FIT T-Shirt",
    price: 2500,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
  },
  {
    id: 14,
    name: "Levi's Jeans",
    price: 5500,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300",
  },
  {
    id: 15,
    name: "PS5 Controller",
    price: 15000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300",
  },
  {
    id: 16,
    name: "Xbox Controller",
    price: 12000,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300",
  },
];

const categories = [
  "All",
  "Shoes",
  "Phones",
  "Laptops",
  "Headphones",
  "Watches",
  "Cameras",
  "Clothing",
  "Gaming",
];

function ProductCard({ name, price, category, image }) {
  return (
    <div
      style={{
        borderRadius: "15px",
        width: "220px",
        overflow: "hidden",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        background: "white",
        transition: "transform 0.2s",
        cursor: "pointer",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src={image}
        alt={name}
        style={{ width: "100%", height: "180px", objectFit: "cover" }}
      />
      <div style={{ padding: "15px" }}>
        <h3 style={{ margin: "0 0 8px", color: "#333" }}>{name}</h3>
        <p
          style={{
            margin: "0 0 8px",
            color: "#6c63ff",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          Rs. {price.toLocaleString()}
        </p>
        <span
          style={{
            background: "#f0eeff",
            color: "#6c63ff",
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {category}
        </span>
      </div>
    </div>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5", fontFamily: "Arial" }}>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #6c63ff, #3f3d56)",
        padding: "25px 30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <h1 style={{ margin: 0, color: "white", fontSize: "28px" }}>🛒 Shop Now</h1>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search products..."
          style={{
            padding: "10px 20px",
            width: "280px",
            borderRadius: "25px",
            border: "none",
            fontSize: "15px",
            outline: "none",
          }}
        />
      </div>

      {/* Body */}
      <div style={{ display: "flex" }}>

        {/* Left Sidebar Filter */}
        <div style={{
          width: "200px",
          minHeight: "100vh",
          background: "white",
          boxShadow: "2px 0 10px rgba(0,0,0,0.05)",
          padding: "30px 20px",
          flexShrink: 0,
        }}>
          <h3 style={{ color: "#3f3d56", marginTop: 0 }}>📦 Categories</h3>
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: "10px 15px",
                marginBottom: "8px",
                borderRadius: "10px",
                cursor: "pointer",
                background: category === cat ? "#6c63ff" : "#f0eeff",
                color: category === cat ? "white" : "#6c63ff",
                fontWeight: "bold",
                fontSize: "14px",
                transition: "all 0.2s",
              }}
            >
              {cat}
            </div>
          ))}
        </div>

        {/* Products Grid */}
        <div style={{ flex: 1, padding: "30px" }}>
          <p style={{ color: "#999", marginTop: 0 }}>
            Showing <strong>{filtered.length}</strong> products
          </p>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "25px",
          }}>
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                name={p.name}
                price={p.price}
                category={p.category}
                image={p.image}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ textAlign: "center", color: "#999", fontSize: "20px" }}>
              😔 No products found!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;