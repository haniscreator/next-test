export default function HowItWorksSection() {
    const steps = [
      "SME ส่งแผนเสนอขาย",
      "นักลงทุนเลือกลงทุน",
      "เงินทุนเข้าสู่ SME",
      "ติดตามผลและรับชำระคืน",
    ];
  
    return (
      <section className="py-[40px] md:py-[50px] bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-[20px]">
            Crowdfunding Platform <br />
            <span className="text-[#0A2342]">เชื่อมโอกาส...สู่ความสำเร็จ</span>
          </h2>
  
          <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 mt-10">
            <div className="md:w-1/2">
              <img
                src="/images/phone-demo.jpg"
                alt="App Preview"
                className="rounded-2xl shadow-lg mx-auto"
              />
            </div>
  
            <ul className="md:w-1/2 text-left space-y-5">
              {steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="h-[60px] w-[60px] flex items-center justify-center rounded-full bg-[#0A2342] text-white font-bold">
                    {i + 1}
                  </div>
                  <p className="text-[18px] leading-[150%]">{step}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
  