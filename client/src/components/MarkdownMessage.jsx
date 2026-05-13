import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function MarkdownMessage({ content }) {
  return (
    <div className="prose prose-sm max-w-none text-slate-700 prose-code:text-cyan-700 dark:prose-invert dark:text-slate-200 dark:prose-code:text-cyan-200">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content || ""}</ReactMarkdown>
    </div>
  );
}

export default MarkdownMessage;
