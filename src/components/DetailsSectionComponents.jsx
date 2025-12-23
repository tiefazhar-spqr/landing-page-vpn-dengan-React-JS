import React from "react";

const DetailsSectionComponents = () => {
  return (
    // Details Section/Features
    <section id="Features" className="mt-25 w-full flex flex-col gap-[60px] md:gap-[100px] bg-white pb-10 scroll-mt-[120px]">
        {/* Card Info */}
      <div className="w-4/5 mx-auto flex items-center px-[50px] min-h-[100px] shadow-[0_10px_20px_rgb(160,158,159)] rounded-[15px]">
            {/* Informasi Pengguna Layanan */}
            <div className="flex items-center gap-[10px]">
              <img src="/User.png" alt="ikon-user" className="block w-[55px] h-[55px] object-contain"/>
            {/* Label Jumlah Pengguna */}
            <div className="flex flex-col gap-[0px] leading-none">
            <span className="text-[25px] font-bold text-[#0B132A]">90+</span>
            <span className="text-[20px] font-semi-bold text-[#0B132A]">Users</span>
            </div>
        </div >
      </div>
    </section>
  )
}

export default DetailsSectionComponents