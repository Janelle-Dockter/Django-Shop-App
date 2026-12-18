import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./InfoExpansion.css";

export default function InfoExpansion({ title, content, markdown = false }) {
  return (
    <details className="info-expansion">
      <summary className="info-expansion__title">{title}</summary>

      <div className="info-expansion__content">
        {markdown ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content ?? ""}
          </ReactMarkdown>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </details>
  );
}