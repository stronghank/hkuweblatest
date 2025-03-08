interface FAQItemProps {
  index: number;
  faq: { question: string; answer: string };
  faqIndex: number | null;
  setFaqIndex: (index: number | null) => void;
}

const FAQItem: React.FC<FAQItemProps> = ({
  index,
  faq,
  faqIndex,
  setFaqIndex,
}) => {
  return (
    <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        className="w-full px-6 py-4 text-left focus:outline-none"
        onClick={() => setFaqIndex(faqIndex === index ? null : index)}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-800">{faq.question}</h3>
          <div
            className={`transition-transform duration-200 ${faqIndex === index ? "rotate-180 transform" : ""}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </button>
      <div
        className={`transition-all duration-200 ease-in-out ${faqIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}
      >
        <div className="px-6 pb-4 text-gray-600 border-t border-gray-100">
          <p className="pt-4">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FAQItem;
