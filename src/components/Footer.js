export default function Footer() {
  const sections = [
    {
      title: "Shop",
      items: ["Fresh Produce", "Dairy & Eggs", "Bakery", "Organic Range", "Meat & Seafood"],
    },
    {
      title: "Company",
      items: ["About Us", "Careers", "Sustainability", "Press", "Investors"],
    },
    {
      title: "Support",
      items: ["Help Centre", "Delivery Info", "Returns Policy", "Contact Us", "FAQs"],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                GB
              </div>
              <span className="font-bold text-white text-lg">Green Basket</span>
            </div>
            <p className="text-sm leading-relaxed">
              Fresh, organic, and locally sourced groceries since 2010. Proudly
              serving 14 locations across the United Kingdom.
            </p>
          </div>
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{s.title}</h4>
              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item}>
                    <span className="text-sm hover:text-white transition cursor-pointer">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            &copy; 2025 Green Basket Ltd. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Registered in England &amp; Wales | Company No. 08234561
          </p>
        </div>
      </div>
    </footer>
  );
}
