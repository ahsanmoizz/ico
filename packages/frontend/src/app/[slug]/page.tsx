import { notFound } from "next/navigation";
import RichTextRenderer from "../../components/CMS/RichTextRenderer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DynamicCMSPage({ params }: PageProps) {
  const { slug } = await params;

  // MOCK DATA: In production, fetch `GET /api/public/cms/pages/${slug}`
  const mockPages: Record<string, { title: string; contentHtml: string; isPublished: boolean; updatedAt: string }> = {
    "about": {
      title: "About Us",
      contentHtml: "<h2>Our Mission</h2><p>To establish a transparent, verified global network of DAILY cryptocurrency agents mapping the bridge between digital assets and localized human trust.</p><ul><li>Strict compliance</li><li>Double-blind video verification</li><li>Real-time balances</li></ul>",
      isPublished: true,
      updatedAt: "2024-03-20T10:00:00Z"
    },
    "privacy-policy": {
      title: "Privacy Policy",
      contentHtml: "<h2>1. Data Collection</h2><p>We respect your privacy. Agent geographic data is intentionally abstracted to localized areas rather than precise coordinates unless explicitly authorized.</p>",
      isPublished: true,
      updatedAt: "2024-03-21T10:00:00Z"
    },
    "terms": {
      title: "Terms of Service",
      contentHtml: "<h2>Usage Agreement</h2><p>By interacting with agents on this directory, you acknowledge that you are responsible for your own custodial security.</p>",
      isPublished: true,
      updatedAt: "2024-03-22T10:00:00Z"
    }
  };

  const page = mockPages[slug];

  if (!page || !page.isPublished) {
    notFound();
  }

  return (
    <div className="min-h-[calc(100vh-64px)] w-full py-16 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12 border-b border-white/10 pb-8 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">{page.title}</h1>
          <p className="text-gray-500 font-mono text-sm">Last updated: {new Date(page.updatedAt).toLocaleDateString()}</p>
        </header>

        <main className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          <RichTextRenderer htmlContent={page.contentHtml} />
        </main>
      </div>
    </div>
  );
}
