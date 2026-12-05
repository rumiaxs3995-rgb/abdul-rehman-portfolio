import React from 'react';
import {
  Bug,
  Boxes,
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react';

interface IconProps {
  iconKey: string;
  size?: number;
  className?: string;
}

export const TechIcon: React.FC<IconProps> = ({ iconKey, size = 16, className }) => {
  switch (iconKey) {
    case 'python':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6.1S3 6.2 3 10.6c0 4.4 2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V4.5S17.3 2 11.9 2Zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#60A5FA"
          />
          <path
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h5.9s3.1.3 3.1-4.1c0-4.4-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.6s-2.5 0-2.5 2.4v3.2S6.7 22 12.1 22Zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FACC15"
          />
        </svg>
      );
    case 'java':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M8.5 16.8c-1.8.5 1.1 1.6 3.7 1.5 2-.1 3.6-.6 4.4-1.1-.8-.3-1.4-.5-2.2-.5-1.8 0-3.9.4-5.9.1ZM7.2 14.3c-1.4.4.9 1.4 3.9 1.4 2.7 0 5-.6 5.6-1.2-.8-.3-1.6-.4-2.8-.4-2.2 0-4.8.4-6.7.2ZM16.8 11.9c1.2-.8 2.4.1 2 1.3-.4 1-1.7 1.7-3 2 .9-.9 1.3-2.1 1-3.3ZM12.3 3.5c.8 1.4-1.8 2.6-1.8 4.2 0 1.2 1.1 2 1.8 2.8-.9-.6-2.7-1.6-2.7-3.1 0-1.6 2-2.7 2.7-3.9Zm3 1.4c.5 1.1-1.4 2-1.4 3.2 0 .9.8 1.5 1.4 2.2-.8-.5-2.2-1.2-2.2-2.4 0-1.2 1.5-2.1 2.2-3ZM6 19.6c3.8.8 9.2.6 12.1-.3.8-.3 1.5-.8 1.2-1.2-.5-.6-2.1-.4-3.7-.3-3.2.2-6.5.4-9.6-.2-1.1-.2-1.4.5-.9 1.1.3.4.5.7.9.9Z"
            fill="#FB923C"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path
            d="M12 4.6v14.8l5.1-1.4L18.2 4.6H12Z"
            fill="#EF652A"
          />
          <path
            d="M7.5 7.5h9l-.2 2.2H9.7l.2 2.2h6.2l-.6 5.3-3.5 1-3.5-1-.2-2.4h2.1l.1 1.1 1.5.4 1.5-.4.2-2H7.9l-.4-6.4Z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.6v14.8l5.1-1.4L18.2 4.6H12Z" fill="#33A9DC" />
          <path
            d="M7.4 7.5h9.2l-.2 2.2h-4.7l4.5 1.8-.4 5.6-3.8 1.1-3.8-1.1-.2-2.4h2.1l.1 1.1 1.8.5 1.8-.5.2-2.3H7.9l-.2-2.1 4.4-1.7H7.6l-.2-2.2Z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'oop':
    case 'boxes':
      return <Boxes size={size} className={className} />;
    case 'logic':
      return <Cpu size={size} className={className} />;
    case 'terminal':
      return <Terminal size={size} className={className} />;
    case 'layout':
      return <LayoutGrid size={size} className={className} />;
    case 'layers':
      return <Layers size={size} className={className} />;
    case 'bug':
      return <Bug size={size} className={className} />;
    case 'sparkles':
      return <Sparkles size={size} className={className} />;
    case 'wand':
      return <Wand2 size={size} className={className} />;
    case 'globe':
      return <Globe size={size} className={className} />;
    default:
      return <Code2 size={size} className={className} />;
  }
};
