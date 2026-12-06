import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Arrow from "../assets/Arrow.png";
import About from './About';
import ReloadIcon from "../assets/reload.png";

const Search = () => {
    const [text, setText] = useState('');
    const [voices, setVoices] = useState([]);
    const [responseText, setResponseText] = useState('');
    const [displayedText, setDisplayedText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showResponse, setShowResponse] = useState(false);
    const typingIntervalRef = useRef(null);

    useEffect(() => {
        const loadVoices = () => {
            const synth = window.speechSynthesis;
            const availableVoices = synth.getVoices();
            if (availableVoices.length !== 0) {
                setVoices(availableVoices);
            }
        };
        if (typeof window !== 'undefined') {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }
        loadVoices();

        return () => {
            // Clean up intervals when component unmounts
            if (typingIntervalRef.current) {
                clearInterval(typingIntervalRef.current);
            }
            window.speechSynthesis.cancel();
        };
    }, []);

    const typeText = (textToType) => {
        // Clear any existing interval
        if (typingIntervalRef.current) {
            clearInterval(typingIntervalRef.current);
        }

        setDisplayedText(''); // Clear previous text
        const words = textToType.split(' ');
        let index = 0;

        typingIntervalRef.current = setInterval(() => {
            if (index < words.length) {
                const word = words[index];
                setDisplayedText(prev => prev + word + ' ');
                index++;
            } else {
                clearInterval(typingIntervalRef.current);
            }
        }, 120); // Typing speed per word
    };

    const speakFullResponse = (textToSpeak) => {
        window.speechSynthesis.cancel(); // Cancel any ongoing speech
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        const preferredVoice = voices.find(v =>
            v.name.includes('Microsoft Zira') ||
            v.name.includes('Mark') ||
            v.name.includes('Daniel')
        );
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }
        utterance.pitch = 0.3;
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    const handleReload = () => {
        setText('');
        setResponseText('');
        setDisplayedText('');
        setShowResponse(false);
        window.speechSynthesis.cancel();
        if (typingIntervalRef.current) {
            clearInterval(typingIntervalRef.current);
        }
    };

    const handleSubmit = async () => {
        if (!text.trim()) return;
        
        setIsLoading(true);
        setShowResponse(true);
        setResponseText('');
        
        // Show thinking message
        typeText("THE BOT IS THINKING ...");
        
        try {
            const res = await axios.post('http://localhost:8000/api/chat', { prompt: text }, { withCredentials: true });
            const response = res.data.data.response;
            console.log(res)
            setResponseText(response);
            
            // Start typing and speaking the response
            typeText(response);
            speakFullResponse(response);
            
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Something went wrong. Please try again!";
            
            // Start typing and speaking the error message
            typeText(errorMessage);
            speakFullResponse(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className='px-5 space-y-3 mt-[390px] -mb-10'>
                <div className='mx-auto max-w-full sm:max-w-[550px] md:max-w-[650px] relative z-20 lg:absolute right-0 bottom-28 flex justify-between flex-col lg:flex-row gap-2 w-full lg:max-w-[500px] bg-black rounded-3xl p-5 lg:mr-14 font-Test-Söhne-Breit-Buch text-white text-xs xl:text-sm'>

                    {!showResponse && (
                        <textarea
                            value={text}
                            rows={8}
                            placeholder='DESCRIBE YOUR SYMPTOMS OR CONCERNS HERE ...'
                            className='w-full bg-transparent outline-none placeholder-white placeholder:text-xs xl:placeholder:text-sm resize-none overflow-hidden'
                            onChange={(e) => setText(e.target.value)}
                        ></textarea>
                    )}

                    {showResponse && (
                        <div className='w-full'>
                            <div className='text-white font-normal font-Test-Söhne-Breit-Buch text-[11px] md:text-xs whitespace-pre-wrap uppercase text-justify leading-[17px] md:leading-[21px]'>
                                {displayedText}
                            </div>
                            {/* Show New Chat button when not loading and there's displayed text */}
                            {!isLoading && displayedText && (
                                <button
                                    onClick={handleReload}
                                    className="group mt-3 flex items-center gap-2 text-black hover:opacity-80 transition-opacity bg-white px-3 py-2 rounded-xl mx-auto
                                    lg:mx-0 xl:px-4 xl:py-3 font-bold">
                                    <img src={ReloadIcon} alt="Reload" className="w-4 h-4 xl:w-6 xl:h-6 transform transition-transform duration-300 group-hover:rotate-180" />
                                    <span>New Chat</span>
                                </button>
                            )}
                        </div>
                    )}

                    {/* Submit button */}
                    <div className='flex mx-auto lg:mx-0 lg:items-end'>
                        {!showResponse && (
                            <button
                                type='submit'
                                className={`w-11 h-11 bg-white rounded-full flex items-center justify-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={handleSubmit}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <img src={Arrow} alt="Submit" className='w-1/2 hover:-rotate-180 duration-200 ease-out' />
                                )}
                            </button>
                        )}
                    </div>
                </div>
                <About />
            </div>
        </>
    );
};

export default Search;