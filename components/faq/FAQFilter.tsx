interface FAQFilterProps {
    categories: string[];
    activeCategory: string;
    setActiveCategory: (category: string) => void;
  }
  export const dynamic = 'force-dynamic'; 
  export default function FAQFilter({
    categories,
    activeCategory,
    setActiveCategory,
  }: FAQFilterProps) {
    return (
      <div>
        <h2 className="text-[22px] font-bold text-investree-navy mb-4">
          เกี่ยวกับบริษัท
        </h2>
        <p className="text-gray-600 mb-6">
          เลือกหัวข้อคำถามเกี่ยวกับบริษัท
        </p>
  
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[14px] border transition ${
                activeCategory === cat
                  ? "bg-investree-green text-white border-investree-green"
                  : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    );
  }
  