import Image from "next/image";

export const dynamic = "force-dynamic";

export default function ManagementTeam() {
  const team = [
    {
      img: "/images/person-1.png",
      name: "ณัฏฐา พฤกษะณุช",
      title: "Chief Executive Officer & Co-Founder",
    },
    {
      img: "/images/person-2.png",
      name: "วรกร ศิริวัฒนา",
      title: "Chief Operating Officer & Co-Founder",
    },
    {
      img: "/images/person-3.png",
      name: "สุนิษา คุ้มพละธรรม",
      title: "Head of Business Development",
    },
    {
      img: "/images/person-4.png",
      name: "เก่งกาจ ราชวิลาสปัญญ์",
      title: "Chief Technology Officer",
    },
  ];

  return (
    <section className="section container py-20">
      <h2 className="text-center text-[26px] md:text-[32px] font-bold text-investree-navy mb-2">
        ทีมบริหาร <span className="text-investree-green">Management</span>
      </h2>
      <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        ทีมบริหารของเราประกอบด้วยผู้เชี่ยวชาญจากหลากหลายสาขาที่มีความมุ่งมั่นในการสร้างสรรค์นวัตกรรมทางการเงินเพื่อการเติบโตอย่างยั่งยืน
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 justify-center text-center">
        {team.map((p, i) => (
          <div key={i} className="text-center">
            <div className="relative mx-auto w-[200px] h-[200px] mb-4 rounded-2xl overflow-hidden bg-gray-50 shadow-sm">
              <Image
                src={p.img}
                alt={p.name}
                fill
                className="object-contain object-top scale-110"
                priority={i === 0} // first image loads early for better LCP
              />
            </div>
            <h3 className="font-semibold text-investree-navy">{p.name}</h3>
            <p className="text-gray-500 text-sm mt-1">{p.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
