export default function HowItWorksSection() {
  const steps = [
    "SME ส่งแผนเสนอขาย",
    "นักลงทุนเลือกลงทุน",
    "เงินทุนเข้าสู่ SME",
    "ติดตามผลและรับชำระคืน",
  ];

  return (
    <section className="section bg-white">
      <div className="container text-center">
        {/* Heading */}
        <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-[20px]">
          Crowdfunding Platform <br />
          <span className="text-investree-navy">เชื่อมโอกาส...สู่ความสำเร็จ</span>
        </h2>

        {/* Image + Steps */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-10 mt-10">
          {/* Image */}
          <div className="md:w-1/2">
            <img
              src="/images/phone-demo.png"
              alt="App Preview"
              className="rounded-2xl shadow-card mx-auto"
            />
          </div>

          {/* Step List */}
          <ul className="md:w-1/2 text-left space-y-5">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="h-[60px] w-[60px] flex items-center justify-center rounded-full bg-investree-navy text-white font-bold">
                  {i + 1}
                </div>
                <p className="text-[18px] leading-[150%] text-investree-black">
                  {step}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
