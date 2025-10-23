import { ChevronDown } from "lucide-react";

interface FAQListProps {
  faqs: {
    category: string;
    question: string;
    answer: string;
  }[];
  activeCategory: string;
  openIndex: number | null;
  setOpenIndex: (index: number | null) => void;
}
export const dynamic = 'force-dynamic';
export default function FAQList({
  faqs,
  activeCategory,
  openIndex,
  setOpenIndex,
}: FAQListProps) {
  const filteredFaqs =
    activeCategory === "หัวข้อทั้งหมด"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="md:col-span-3">
      {filteredFaqs.map((item, index) => (
        <div
          key={index}
          className="border-b border-gray-200 py-4 cursor-pointer"
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        >
          <div className="flex justify-between items-center">
            <h3 className="text-[16px] md:text-[17px] font-medium text-investree-navy">
              {item.question}
            </h3>
            <ChevronDown
              className={`w-5 h-5 transition-transform ${
                openIndex === index
                  ? "rotate-180 text-investree-green"
                  : "text-gray-500"
              }`}
            />
          </div>

          {openIndex === index && (
            <p className="mt-3 text-gray-600 text-[15px] leading-relaxed">
              {item.answer}
            </p>
          )}
        </div>
      ))}

      <div className="text-center mt-10">
        <button className="px-6 py-3 border border-gray-300 rounded-full text-gray-600 hover:bg-gray-100 transition">
          View More (9/15)
        </button>
      </div>
    </div>
  );
}
