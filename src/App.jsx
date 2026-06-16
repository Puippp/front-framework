import React from 'react'
import { foods } from './data/foods'
import FoodCard from './components/FoodCard'
import './App.css' // ยัง import ไว้สำหรับปรับแต่งสีพื้นหลังเล็กน้อย

const App = () => {
  return (
    // container: ควบคุมความกว้างของหน้าจอ | py-5: ดันระยะห่างบน-ล่าง
    <div className="container py-5">
      
      {/* ส่วนหัวข้อของเว็บไซต์ */}
      <div className="text-center mb-5">
        <h1 className="text-warning fw-bold display-5 mb-2">ร้านอาหารออนไลน์</h1>
        <p className="text-muted fs-5">เลือกชมเมนูอาหารแสนอร่อยที่เราคัดสรรมาเพื่อคุณ</p>
        <hr className="w-25 mx-auto text-warning" style={{ height: '3px', opacity: 1 }} />
      </div>

      {/* ส่วนโครงข่ายระบบ Grid แสดง Card อาหาร
          - row-cols-1: จอมือถือเล็กสุดโชว์ 1 คอลัมน์ 
          - row-cols-md-2: จอแท็บเล็ตโชว์ 2 คอลัมน์
          - row-cols-lg-3: จอคอมพิวเตอร์โชว์ 3 คอลัมน์ (ปรับให้การ์ดใหญ่ขึ้นน่าสนใจขึ้น)
          - g-4: ระยะห่างระหว่างกล่องอาหาร
      */}
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {foods.map((food) => (
          // ใส่คีย์ที่จุดเริ่มต้นการวนลูปส่งเข้า FoodCard
          <FoodCard key={food.id} food={food} />
        ))}
      </div>

    </div>
  )
}

export default App