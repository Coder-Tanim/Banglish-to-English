
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Banglish to English Translator
            </h1>
            <p className="mt-4 text-lg text-gray-400">
                Instantly convert colloquial Banglish into proper, fluent English.
            </p>
        </header>
    );
};

export default Header;
