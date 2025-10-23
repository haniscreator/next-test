export const dynamic = 'force-dynamic';
export default function CTASection() {
    return (
      <section className="bg-gradient-to-r from-investree-navy to-investree-blue text-white text-center py-16 rounded-none md:rounded-2xl container mb-20 shadow-lg">
        <h2 className="text-[24px] md:text-[28px] font-semibold mb-4">
          ก้าวต่อไปกับเรา
        </h2>
        <p className="text-white/90 mb-8 max-w-xl mx-auto">
          การเดินทางที่พาเราก้าวไปข้างหน้าเพื่อสร้างโอกาสทางการเงินที่เท่าเทียม
          ร่วมเป็นส่วนหนึ่งกับเราในการขับเคลื่อนการเติบโตอย่างยั่งยืน
        </p>
        <div className="flex justify-center gap-4">
          <button className="btn-outline bg-white text-investree-navy hover:bg-gray-100">
            สมัครร่วมงาน
          </button>
          <button className="btn-green">ร่วมเป็นพันธมิตร</button>
        </div>
      </section>
    );
  }
  