import React, { useState, useEffect } from 'react';
import { useGame } from '../store/GameContext';
import { questMessages, tvMessages } from '../data';
import { showRSYAFullscreen, playSound } from '../ads';
import { YandexAdBlock } from './YandexAdBlock';

export const QuestScreen = () => {
    const { setScreen, updateState } = useGame();
    const [step, setStep] = useState(0);
    const [timer, setTimer] = useState(90);
    const [msg, setMsg] = useState('Нужно изгнать Сомова...');

    useEffect(() => {
        if (timer <= 0) {
            alert('СОМОВ ОСТАЛСЯ!');
            setStep(0);
            setTimer(90);
            setMsg('Начни заново...');
        }
        const int = setInterval(() => setTimer(t => t - 1), 1000);
        return () => clearInterval(int);
    }, [timer]);

    const click = (s: number) => {
        if (s !== step) {
            playSound('lose');
            setMsg('НЕПРАВИЛЬНЫЙ ПОРЯДОК!');
            return;
        }
        if (s === 1) {
            playSound('tv');
            setMsg(tvMessages[Math.floor(Math.random() * tvMessages.length)]);
        } else {
            playSound('click');
            setMsg(questMessages[s]);
        }
        setStep(s + 1);
        if (s + 1 >= 4) {
            setMsg('СОМОВ ИЗГНАН!');
            setTimeout(() => {
                // Показ полноэкранной рекламы РСЯ между уровнями (интерстишел)
                showRSYAFullscreen('R-A-123456-2', () => {
                    updateState({ tutorialCompleted: true });
                    setScreen('game');
                });
            }, 1000);
        }
    };

    const steps = [
        { icon: '☕', label: 'КОФЕ' },
        { icon: '📺', label: 'ТВ' },
        { icon: '🚪', label: 'ДВЕРЬ' },
        { icon: '👨‍🦲', label: 'СОМОВ' }
    ];

    return (
        <div className="w-full max-w-4xl mx-auto mt-4 sm:mt-10 p-4 sm:p-10 retro-window text-white">
            <h2 className="mb-6 text-[#d4af37] text-sm sm:text-lg">ИЗГНАНИЕ СОМОВА</h2>
            
            <div className="flex justify-between items-center mb-6 text-[10px] sm:text-xs text-gray-400">
                <div>ПРОГРЕСС: {Math.min(step, 4)} / 4</div>
                <div className={timer < 10 ? 'text-red-500 animate-pulse' : ''}>ВРЕМЯ: {timer}</div>
            </div>

            <div className="bg-[#111827] border-[3px] border-[#39425e] p-6 mb-8 min-h-[100px] flex items-center justify-center text-[10px] sm:text-xs text-center leading-relaxed">
                {msg}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {steps.map((st, i) => (
                    <button
                        key={i}
                        className={`retro-btn flex flex-col justify-center items-center h-[120px] sm:h-[140px] text-3xl sm:text-4xl hover:-translate-y-1 ${step > i ? 'border-[#4ade80] bg-[#16301d]' : ''}`}
                        onClick={() => click(i)}
                    >
                        {st.icon}
                        <span className="text-[10px] mt-4 opacity-70">{st.label}</span>
                    </button>
                ))}
            </div>
            
            <YandexAdBlock blockId="R-A-123456-1" className="mt-8" />
        </div>
    );
};
