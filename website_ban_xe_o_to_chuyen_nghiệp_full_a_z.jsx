import React, { useState } from "react";

const initialCars = [
  {
    id: 1,
    name: "Mercedes C300 AMG",
    year: 2020,
    km: "3 vạn km",
    price: "1 tỷ 250 triệu",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    description: "Xe đẹp, zin, full option"
  }
];

export default function CarWebsite() {
  const [cars, setCars] = useState(initialCars);
  const [form, setForm] = useState({ name: "", year: "", km: "", price: "", image: "" });

  const handleAddCar = () => {
    if (!form.name) return;
    setCars([...cars, { ...form, id: Date.now() }]);
    setForm({ name: "", year: "", km: "", price: "", image: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-black text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">QUÂN CAR</h1>
        <div>📲 0799 22 3333</div>
      </header>

      {/* Banner */}
      <div className="bg-black text-white p-6 text-center">
        <h2 className="text-2xl font-bold">Siêu thị xe sang</h2>
        <p>Mua bán - Ký gửi - Thu xe toàn quốc</p>
      </div>

      {/* Add Car (Admin giả lập) */}
      <div className="p-6 bg-white">
        <h2 className="font-bold mb-3">➕ Đăng xe mới</h2>
        <div className="grid md:grid-cols-5 gap-2">
          <input placeholder="Tên xe" className="border p-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input placeholder="Năm" className="border p-2" value={form.year} onChange={e => setForm({...form, year: e.target.value})} />
          <input placeholder="Km" className="border p-2" value={form.km} onChange={e => setForm({...form, km: e.target.value})} />
          <input placeholder="Giá" className="border p-2" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
          <input placeholder="Link ảnh" className="border p-2" value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
        </div>
        <button onClick={handleAddCar} className="mt-3 bg-black text-white px-4 py-2">Đăng xe</button>
      </div>

      {/* Car List */}
      <div className="p-6 grid md:grid-cols-3 gap-4">
        {cars.map(car => (
          <div key={car.id} className="bg-white p-4 rounded shadow">
            <img src={car.image} className="h-40 w-full object-cover" />
            <h3 className="font-bold mt-2">{car.name}</h3>
            <p>{car.year} - {car.km}</p>
            <p className="text-red-500 font-bold">{car.price}</p>
            <div className="flex gap-2 mt-2">
              <a href="tel:0799223333" className="bg-black text-white px-2 py-1 w-1/2 text-center">Gọi</a>
              <a href="https://zalo.me/0799223333" className="bg-blue-500 text-white px-2 py-1 w-1/2 text-center">Zalo</a>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-4">
        © Quân Car
      </footer>
    </div>
  );
}
