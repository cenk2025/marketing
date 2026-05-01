import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="container-narrow py-16">
        <article className="prose-output">{children}</article>
      </main>
      <Footer />
    </>
  );
}
