const SECTIONS = [
  { id: "publications", label: "Publications" },
  { id: "software", label: "Software" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <nav className="border-y-2 border-gray-200 py-4">
      <ul className="flex flex-wrap justify-center gap-x-6 md:justify-start">
        {SECTIONS.map((section) => (
          <li key={section.id} className="py-1">
            <a
              href={`#${section.id}`}
              className="transition-colors hover:text-blue-600"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
