import React, { useState, useCallback } from 'react';
import { translateBanglishToEnglishStream, Formality } from '../services/geminiService';
import Loader from './Loader';
import TranslateIcon from './icons/TranslateIcon';
import CopyIcon from './icons/CopyIcon';
import ClearIcon from './icons/ClearIcon';

const DEFAULT_BANGLISH_TEXT = "Ami kal university jabo. Tumi ki ashbe?";

const Translator: React.FC = () => {
    const [banglishText, setBanglishText] = useState<string>(DEFAULT_BANGLISH_TEXT);
    const [englishText, setEnglishText] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState<string>('');
    const [formality, setFormality] = useState<Formality>('Formal');

    const handleTranslate = useCallback(async () => {
        if (!banglishText.trim() || isLoading) return;

        setIsLoading(true);
        setError(null);
        setEnglishText('');
        setCopySuccess('');

        try {
            const stream = await translateBanglishToEnglishStream(banglishText, formality);
            for await (const chunk of stream) {
                setEnglishText(prev => prev + chunk.text);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [banglishText, isLoading, formality]);

    const handleCopyToClipboard = useCallback(() => {
        if (!englishText) return;
        navigator.clipboard.writeText(englishText).then(() => {
            setCopySuccess('Copied!');
            setTimeout(() => setCopySuccess(''), 2000);
        }, () => {
            setCopySuccess('Failed to copy');
            setTimeout(() => setCopySuccess(''), 2000);
        });
    }, [englishText]);
    
    const handleClearInput = useCallback(() => {
        setBanglishText('');
        setEnglishText('');
        setError(null);
        setCopySuccess('');
    }, []);

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Input Panel */}
                <div className="relative flex flex-col gap-2">
                    <label htmlFor="banglish-input" className="text-sm font-medium text-gray-400">Enter Banglish</label>
                    <textarea
                        id="banglish-input"
                        value={banglishText}
                        onChange={(e) => setBanglishText(e.target.value)}
                        placeholder="e.g., Ami tomake onek miss korchi..."
                        className="w-full h-60 p-4 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                        disabled={isLoading}
                    />
                    {banglishText && !isLoading && (
                        <button 
                            onClick={handleClearInput}
                            className="absolute top-9 right-3 text-gray-500 hover:text-white transition-colors"
                            aria-label="Clear input"
                        >
                            <ClearIcon />
                        </button>
                    )}
                </div>

                {/* Output Panel */}
                <div className="relative flex flex-col gap-2">
                    <label htmlFor="english-output" className="text-sm font-medium text-gray-400">Proper English</label>
                    <div className="w-full h-60 p-4 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 overflow-y-auto relative">
                        <p className="whitespace-pre-wrap">{englishText}</p>
                    </div>
                     {englishText && !isLoading && (
                        <div className="absolute top-9 right-3 flex items-center gap-2">
                            {copySuccess && <span className="text-xs text-green-400 transition-opacity duration-300">{copySuccess}</span>}
                            <button 
                                onClick={handleCopyToClipboard}
                                className="text-gray-500 hover:text-white transition-colors"
                                aria-label="Copy to clipboard"
                            >
                                <CopyIcon />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Formality Selector */}
            <div className="flex justify-center items-center gap-2 sm:gap-4">
                <span className="text-sm font-medium text-gray-400">Tone:</span>
                {(['Formal', 'Casual', 'Professional'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFormality(f)}
                        disabled={isLoading}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${
                            formality === f
                                ? 'bg-blue-600 text-white shadow-lg'
                                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Action Button */}
            <div className="flex justify-center mt-4">
                <button
                    onClick={handleTranslate}
                    disabled={isLoading || !banglishText.trim()}
                    className="flex items-center justify-center gap-3 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all duration-300 ease-in-out"
                >
                    {isLoading ? (
                        <>
                            <Loader />
                            <span>Translating...</span>
                        </>
                    ) : (
                        <>
                            <TranslateIcon />
                            <span>Translate</span>
                        </>
                    )}
                </button>
            </div>

            {error && (
                <div className="text-center p-3 mt-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg">
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default Translator;
