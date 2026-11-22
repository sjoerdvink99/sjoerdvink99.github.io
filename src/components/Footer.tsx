const buildDate = new Date();

const updated = buildDate.toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "Europe/Amsterdam",
});

export default function Footer() {
  return (
    <footer className="py-6 text-center text-xs text-gray-400">
      <p>
        © {buildDate.getFullYear()} Sjoerd Vink · Last updated {updated}
      </p>
    </footer>
  );
}
