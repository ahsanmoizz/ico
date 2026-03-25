"use client"

// In a real production build, use isomorphic-dompurify here to sanitize HTML
// import DOMPurify from 'isomorphic-dompurify';

interface RichTextRendererProps {
  htmlContent: string;
}

export default function RichTextRenderer({ htmlContent }: RichTextRendererProps) {
  // const cleanHTML = DOMPurify.sanitize(htmlContent);

  return (
    <article 
      className="prose prose-invert prose-indigo prose-lg max-w-none 
                 prose-headings:font-bold prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:underline
                 prose-img:rounded-2xl prose-img:shadow-xl"
      dangerouslySetInnerHTML={{ __html: htmlContent }} 
    />
  );
}
