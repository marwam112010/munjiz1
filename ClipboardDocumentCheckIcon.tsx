import React from 'react';

const ClipboardDocumentCheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-1.125 0-2.063.938-2.063 2.063v15.375c0 1.125.938 2.063 2.063 2.063h12.75c1.125 0 2.063-.938 2.063-2.063V12.311m-15.375 0c.23.003.46.006.69.006h1.568c.433 0 .848-.174 1.144-.469l.723-.723a.852.852 0 011.206 0l.723.723c.296.296.71.469 1.144.469h1.568c.23 0 .46-.003.69-.006m-15.375 0a2.063 2.063 0 00-2.063-2.063V6.75c0-1.125.938-2.063 2.063-2.063h4.5m11.375 1.5-3.375 3.375-1.5-1.5" />
  </svg>
);

export default ClipboardDocumentCheckIcon;
