export interface Software {
  name: string;
  description: string;
  logo: string;
  website: string;
  github?: string;
}

export const software: Software[] = [
  {
    name: "Modelscape",
    description: "Controlled behavioral mapping of large language models.",
    logo: "/images/logos/modelscape.svg",
    website: "https://modelscape.github.io/modelscape/",
    github: "https://github.com/Modelscape/modelscape",
  },
  {
    name: "Tracegram",
    description:
      "A grammar of agent processes, with declarative views compiled to Vega.",
    logo: "/images/logos/tracegram.svg",
    website: "https://sjoerdvink99.github.io/tracegram/",
    github: "https://github.com/sjoerdvink99/tracegram",
  },
  {
    name: "GraphPolaris",
    description:
      "Visual analytics platform for exploring and querying graph data.",
    logo: "/images/logos/graphpolaris.svg",
    website: "https://www.graphpolaris.com/",
  },
];
