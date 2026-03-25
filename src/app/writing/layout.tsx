import BlogNavbar from "@/components/writing/BlogNavbar";
import Footer from "@/components/Footer";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BlogNavbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
