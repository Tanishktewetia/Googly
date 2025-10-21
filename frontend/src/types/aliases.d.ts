// Allow importing images (already declared in assets.d.ts) and virtual figma asset imports
declare module 'figma:asset/*';
declare module 'asset/*';

// Some source files import packages with an inline version suffix like
// 'lucide-react@0.487.0' or '@radix-ui/react-scroll-area@1.2.3'. Vite maps
// these to real packages via resolve.alias at build time, but TypeScript
// doesn't understand those names. The wildcard below tells TS to accept
// any module with a '@' in its name (e.g. 'lucide-react@0.487.0').
declare module '*@*';

// Provide a fallback for radix packages with scoped names
declare module '@radix-ui/*';

export {}
