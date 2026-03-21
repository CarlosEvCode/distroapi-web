"use client";

import { useState, useMemo } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

// Simple syntax highlighting for JSON and bash
function highlightCode(code: string, language?: string): React.ReactNode {
  if (language === "json") {
    return highlightJSON(code);
  }
  if (language === "bash" || language === "shell") {
    return highlightBash(code);
  }
  return code;
}

function highlightJSON(code: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let key = 0;
  
  // Regex to match JSON tokens
  const regex = /("(?:[^"\\]|\\.)*")(\s*:)?|(\b(?:true|false|null)\b)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|([{}\[\],:])/g;
  let lastIndex = 0;
  let match;
  
  while ((match = regex.exec(code)) !== null) {
    // Add any text before this match
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    
    const [fullMatch, str, colon, bool, num, punct] = match;
    
    if (str) {
      if (colon) {
        // It's a key
        parts.push(
          <span key={key++} className="text-syntax-key">{str}</span>,
          <span key={key++} className="text-syntax-punct">{colon}</span>
        );
      } else {
        // It's a string value
        parts.push(<span key={key++} className="text-syntax-string">{str}</span>);
      }
    } else if (bool) {
      parts.push(<span key={key++} className="text-syntax-bool">{bool}</span>);
    } else if (num) {
      parts.push(<span key={key++} className="text-syntax-number">{num}</span>);
    } else if (punct) {
      parts.push(<span key={key++} className="text-syntax-punct">{punct}</span>);
    }
    
    lastIndex = regex.lastIndex;
  }
  
  // Add remaining text
  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex));
  }
  
  return parts;
}

function highlightBash(code: string): React.ReactNode {
  const lines = code.split('\n');
  
  return lines.map((line, i) => {
    const parts: React.ReactNode[] = [];
    let key = 0;
    
    // Match comments
    if (line.trim().startsWith('#')) {
      return (
        <span key={i}>
          <span className="text-syntax-comment">{line}</span>
          {i < lines.length - 1 ? '\n' : ''}
        </span>
      );
    }
    
    // Match command at start (like curl, GET, POST)
    const commandMatch = line.match(/^(\s*)(curl|wget|GET|POST|PUT|DELETE|PATCH|npm|npx|yarn|pnpm|git|cd|ls|mkdir|rm|cp|mv|echo|cat|grep|awk|sed)(\s|$)/);
    if (commandMatch) {
      parts.push(commandMatch[1]); // whitespace
      parts.push(<span key={key++} className="text-syntax-command">{commandMatch[2]}</span>);
      const rest = line.slice(commandMatch[1].length + commandMatch[2].length);
      
      // Highlight URLs
      const highlighted = highlightURLsAndFlags(rest, key);
      parts.push(highlighted);
    } else {
      // Just highlight URLs and flags
      const highlighted = highlightURLsAndFlags(line, key);
      parts.push(highlighted);
    }
    
    return (
      <span key={i}>
        {parts}
        {i < lines.length - 1 ? '\n' : ''}
      </span>
    );
  });
}

function highlightURLsAndFlags(text: string, startKey: number): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let key = startKey;
  
  // Simple regex to find URLs and flags
  const regex = /(https?:\/\/[^\s"']+)|(-{1,2}[\w-]+)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)*')/g;
  let lastIndex = 0;
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    
    const [fullMatch] = match;
    
    if (fullMatch.startsWith('http')) {
      parts.push(<span key={key++} className="text-syntax-url">{fullMatch}</span>);
    } else if (fullMatch.startsWith('-')) {
      parts.push(<span key={key++} className="text-syntax-flag">{fullMatch}</span>);
    } else if (fullMatch.startsWith('"') || fullMatch.startsWith("'")) {
      parts.push(<span key={key++} className="text-syntax-string">{fullMatch}</span>);
    }
    
    lastIndex = regex.lastIndex;
  }
  
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  
  return parts.length > 0 ? parts : text;
}

export function CodeBlock({
  code,
  language,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  
  const highlightedCode = useMemo(() => highlightCode(code, language), [code, language]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("group relative rounded-lg border border-border bg-muted/50", className)}>
      {/* Header bar with language badge and copy button */}
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        {language ? (
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {language}
          </span>
        ) : (
          <span />
        )}
        <button
          onClick={copyToClipboard}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
      {/* Code content */}
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
        <code>{highlightedCode}</code>
      </pre>
    </div>
  );
}
