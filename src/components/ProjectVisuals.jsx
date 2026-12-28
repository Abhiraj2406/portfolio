import { useState } from 'react';
import { Code2, Database, Layers, MessageSquare, User } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackKind = 'project',
}) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-container text-on-surface-variant p-6 ${className}`}
      >
        {fallbackKind === 'portrait' ? (
          <User className="w-12 h-12 stroke-[1.5] text-on-surface/40 mb-3" />
        ) : (
          <Code2 className="w-9 h-9 stroke-[1.5] text-on-surface/40 mb-2" />
        )}
        <span className="text-[13px] font-medium text-on-surface/70 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function OpenChatArchitecturePreview() {
  return (
    <div
      role="img"
      aria-label="OpenChat multi-agent architecture preview"
      className="w-full h-52 bg-surface-container border-b border-border-subtle p-5 flex flex-col justify-between overflow-hidden select-none"
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
        <span>openchat / orchestration-graph</span>
        <span>streaming · rag</span>
      </div>

      <div className="grid grid-cols-3 gap-3 items-center my-auto">
        <div className="bg-surface border border-border-subtle rounded p-2.5 flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-on-surface">
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-semibold truncate">Client Prompt</span>
          </div>
          <span className="text-[10px] font-mono text-on-surface-variant">React + SSE</span>
        </div>

        <div className="relative bg-primary text-on-primary rounded p-2.5 flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-semibold truncate">LangGraph</span>
          </div>
          <span className="text-[10px] font-mono text-white/70">Agent Router</span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="bg-surface border border-border-subtle rounded px-2.5 py-1.5 flex items-center gap-1.5">
            <Database className="w-3 h-3 text-on-surface shrink-0" />
            <span className="text-[10px] font-medium text-on-surface truncate">Qdrant RAG</span>
          </div>
          <div className="bg-surface border border-border-subtle rounded px-2.5 py-1.5 flex items-center gap-1.5">
            <Code2 className="w-3 h-3 text-on-surface shrink-0" />
            <span className="text-[10px] font-medium text-on-surface truncate">Redis Cache</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border-subtle text-[11px] text-on-surface-variant">
        <span>MERN microservices · LangChain</span>
        <span className="font-mono">Docker</span>
      </div>
    </div>
  );
}
