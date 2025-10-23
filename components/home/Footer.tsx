import Image from "next/image";

export const dynamic = "force-dynamic";

export default function Footer() {
  return (
    <footer className="bg-investree-navy text-white py-10 text-sm md:text-base">
      {/* ✅ Container */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-8">
        {/* Column 1 */}
        <div>
          <h3 className="font-medium mb-3 text-[18px]">Investree</h3>
          <p className="font-light leading-[150%]">
            อาคารสินธร 1 ชั้น 11 ถนนวิทยุ แขวงลุมพินี เขตปทุมวัน กรุงเทพฯ 10400
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-medium mb-3 text-[18px]">เกี่ยวกับเรา</h3>
          <ul className="space-y-2 font-light">
            <li>ระบบงาน</li>
            <li>ลงทุน</li>
            <li>คำถามที่พบบ่อย</li>
          </ul>
        </div>

        {/* Column 3 — Social Media */}
        <div>
          <h3 className="font-medium mb-3 text-[18px]">Social Media</h3>
          <div className="flex items-center gap-4">
            {/* ✅ Facebook */}
            <a
              href="https://www.facebook.com/investreeth"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition"
            >
              <Image
                src="/images/icon-facebook.svg"
                alt="Facebook"
                width={28}
                height={28}
                className="w-6 h-6 md:w-7 md:h-7"
                priority={false}
              />
            </a>

            {/* ✅ LinkedIn */}
            <a
              href="https://www.linkedin.com/company/investree-thailand"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition"
            >
              <Image
                src="/images/icon-linkedin.svg"
                alt="LinkedIn"
                width={28}
                height={28}
                className="w-6 h-6 md:w-7 md:h-7"
                priority={false}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center mt-10 text-investree-green font-medium">
        #EveryoneCanGrow
      </div>
    </footer>
  );
}
