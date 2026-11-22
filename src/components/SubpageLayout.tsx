import Footer from "./Footer";

export default function SubpageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full flex-col px-4 md:px-8 lg:w-3/4 xl:w-3/5">
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
