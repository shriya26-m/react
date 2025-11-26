import ReportCard from "./ReportCard";

export default function ReportsCards() {
  const cards = [
    {
      category: "Analyst report",
      title: "IDC MarketScape: Worldwide DaaS 2025 Vendor Assessment",
      buttonText: "Get the expert",
    },
    {
      category: "Analyst report",
      title: "2025 Gartner® Magic Quadrant™ for Public Cloud IT Transformation Services",
      buttonText: "Get the report",
    },
    {
      category: "Ebook",
      title: "Beyond Today: Building Your Applications Landscape for the Future",
      buttonText: "Read the ebook",
    },
  ];

  return (
    <section className="px-16 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {cards.map((card, index) => (
          <ReportCard
            key={index}
            category={card.category}
            title={card.title}
            buttonText={card.buttonText}
          />
        ))}
      </div>
    </section>
  );
}
