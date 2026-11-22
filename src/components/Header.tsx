import Image from "next/image";

const SOCIALS = [
  {
    href: "https://github.com/sjoerdvink99",
    icon: "/images/icons/github.svg",
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/sjoerdvink/",
    icon: "/images/icons/linkedin.svg",
    label: "LinkedIn",
  },
  {
    href: "mailto:sjoerdvink@icloud.com",
    icon: "/images/icons/mail.svg",
    label: "Email",
  },
];

const BUTTONS = [
  { href: "/images/resume.pdf", label: "CV" },
  {
    href: "https://scholar.google.com/citations?user=kHXpSd0AAAAJ&hl=en",
    label: "Google Scholar",
  },
];

export default function Header() {
  return (
    <header className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-4 py-8 sm:gap-x-8 sm:gap-y-0 md:py-12">
      <Image
        src="/images/sjoerd.jpg"
        width={160}
        height={160}
        className="h-24 w-24 shrink-0 object-cover sm:row-span-2 sm:h-32 sm:w-32 md:h-40 md:w-40"
        alt="Portrait of Sjoerd Vink"
        priority
      />
      <div className="min-w-0 sm:self-end">
        <h1 className="text-2xl font-light tracking-tight sm:text-3xl md:text-4xl">
          Sjoerd Vink{" "}
          <span className="align-middle text-base font-light text-gray-500">
            /ʃuːrt/
          </span>
        </h1>
        <p className="mt-1 font-light text-gray-600">
          PhD Candidate in Computer Science
          <br />
          Utrecht University &amp; Tufts University
        </p>
      </div>
      <div className="col-span-2 sm:col-span-1 sm:col-start-2 sm:self-start">
        <div className="flex flex-wrap gap-2 sm:mt-3">
          {BUTTONS.map((button) => (
            <a
              key={button.label}
              href={button.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border border-gray-300 px-3 py-1.5 text-sm font-light leading-none transition-colors hover:border-gray-900 hover:bg-gray-50"
            >
              {button.label}
            </a>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              {...(social.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="opacity-90 transition hover:-translate-y-0.5 hover:opacity-100"
            >
              <Image src={social.icon} width={24} height={24} alt="" />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
