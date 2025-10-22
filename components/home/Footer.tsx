export default function Footer() {
    return (
      <footer className="bg-[#0A2342] text-white py-10 text-sm md:text-base">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-medium mb-3 text-[18px]">Investree</h3>
            <p className="font-light leading-[150%]">
              อาคารสินธร 1 ชั้น 11 ถนนวิทยุ แขวงลุมพินี เขตปทุมวัน กรุงเทพฯ 10400
            </p>
          </div>
  
          <div>
            <h3 className="font-medium mb-3 text-[18px]">เกี่ยวกับเรา</h3>
            <ul className="space-y-2 font-light">
              <li>ระบบงาน</li>
              <li>ลงทุน</li>
              <li>คำถามที่พบบ่อย</li>
            </ul>
          </div>
  
          <div>
            <h3 className="font-medium mb-3 text-[18px]">Social Media</h3>
            <ul className="space-y-2">
              <li>@investreeth</li>
              <li>@investreeth</li>
            </ul>
          </div>
        </div>
  
        <div className="text-center mt-10 text-[#3BB143] font-medium">
          #EveryoneCanGrow
        </div>
      </footer>
    );
  }
  