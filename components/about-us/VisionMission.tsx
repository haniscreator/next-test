export const dynamic = 'force-dynamic';
export default function VisionMission() {
    return (
      <section className="section container text-center md:text-left py-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-investree-navy text-[22px] font-semibold mb-3">
              วิสัยทัศน์ <span className="text-investree-green">Vision</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              เรามุ่งมั่นเป็นส่วนหนึ่งในการช่วยเหลือธุรกิจ SME ที่ขาดโอกาสทางการเงินให้เข้าถึงแหล่งเงินทุนได้อย่างเท่าเทียม
              และสร้างสังคมการเงินที่ทุกคนสามารถเข้าถึงได้ (Financial Inclusion)
            </p>
          </div>
  
          <div>
            <h2 className="text-investree-navy text-[22px] font-semibold mb-3">
              พันธกิจ <span className="text-investree-green">Mission</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              พัฒนาแพลตฟอร์มการให้บริการด้านการเงินแบบดิจิทัล ผ่าน
              <span className="text-investree-green font-medium">
                {" "}
                Crowdfunding Platform{" "}
              </span>
              ที่มีประสิทธิภาพ โปร่งใส และยั่งยืน เพื่อเชื่อมโยงนักลงทุนกับธุรกิจ
              SME ให้เกิดโอกาสทางการลงทุนที่มั่นคงและเติบโตไปด้วยกัน
            </p>
          </div>
        </div>
  
        <div className="text-center mt-10">
          <p className="text-investree-green text-[20px] font-semibold">
            #EveryoneCanGrow
          </p>
        </div>
      </section>
    );
  }
  