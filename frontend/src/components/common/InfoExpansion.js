import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./InfoExpansion.css";

export default function InfoExpansion({ title, content}) {
  return (
    <details className="info-expansion">
      <summary className="info-expansion-title">{title}</summary>

      <div className="info-expansion-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content ?? ""}
        </ReactMarkdown>
      </div>
    </details>
  );
}