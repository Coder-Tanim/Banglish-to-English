
import React from 'react';
import Header from './components/Header';
import Translator from './components/Translator';

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
                <Header />
                <main className="mt-8">
                    <Translator />
                </main>
                 <footer className="text-center text-gray-500 mt-12 py-4">
                    <p>Powered by Gemini</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
