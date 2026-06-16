import React from 'react'

const FoodCard = ({ food }) => {
  return (
    <div className="col">
      {/* card h-100: ทำให้การ์ดสูงเท่ากันหมด | shadow-sm: เงาละมุน | border-0: ลบเส้นขอบเดิม */}
      <div className="card h-100 shadow-sm border-0 position-relative">
        
        {/* 6. แสดงป้าย "อาหารขายดี" ในการ์ดบางรายการ */}
        {food.isBestSeller && (
          <span className="position-absolute top-0 end-0 badge bg-danger m-3 z-1 px-3 py-2 rounded-pill shadow-sm">
            🔥 ขายดี
          </span>
        )}

        {/* รูปภาพอาหาร */}
        <img 
          src={food.image} 
          className="card-img-top" 
          alt={food.name} 
          style={{ objectFit: 'cover', height: '180px' }}
        />
        
        {/* ส่วนเนื้อหาภายใน Card */}
        <div className="card-body d-flex flex-column p-4">
          {/* ประเภทอาหาร */}
          <span className="badge bg-light text-secondary border mb-2 align-self-start px-2.5 py-1.5 rounded-pill small">
            {food.type}
          </span>
          
          {/* ชื่ออาหาร */}
          <h5 className="card-title fw-bold text-dark mb-1">{food.name}</h5>
          
          {/* 2. แสดงรีวิว Rating (ดาว) */}
          <div className="text-warning mb-3 small">{food.rating}</div>
          
          {/* ราคาอาหารและการจัดวางด้านล่างสุด */}
          <div className="mt-auto pt-3 border-top">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-muted small">ราคา</span>
              <span className="fs-4 fw-bold text-success">{food.price} <span className="fs-6 fw-normal text-muted">บาท</span></span>
            </div>
            
            {/* 3. เพิ่มปุ่ม "สั่งเลย" ในการ์ดอาหาร */}
            <button className="btn btn-warning w-100 fw-bold text-white shadow-sm rounded-3 py-2">
              🛒 สั่งเลย
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default FoodCard