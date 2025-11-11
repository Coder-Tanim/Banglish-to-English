
import React from 'react';

const TranslateIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m4 0h6m-7 4h4m-4 4h4m-4 4h4M3 21l4-4m0 0l4-4m-4 4H3" />
    </svg>
);

export default TranslateIcon;
