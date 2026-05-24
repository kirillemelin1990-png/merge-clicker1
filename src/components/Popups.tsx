import React from 'react';
import { useGame } from '../store/GameContext';
import { showRSYARewarded } from '../ads';

export const Popups = () => {
    const { activeChaos, setActiveChaos, activePress, setActivePress, state, updateState, clampStats } = useGame();

    const handleChaosAction = (choice: { rewarded?: boolean, action: Function }) => {
        if (choice.rewarded) {
            // Вызов рекламы с вознаграждением (Rewarded)
            showRSYARewarded('R-A-123456-3', () => {
                choice.action(updateState, state);
                setActiveChaos(null);
            });
        } else {
            choice.action(updateState, state);
            setActiveChaos(null);
        }
    };

    const handlePressAction = (answer: { rewarded?: boolean, action: Function }) => {
        if (answer.rewarded) {
            // Аналогично, используем блок с вознаграждением
            showRSYARewarded('R-A-123456-3', () => {
                answer.action(updateState, state);
                setActivePress(null);
            });
        } else {
            answer.action(updateState, state);
            setActivePress(null);
        }
    };

    if (activeChaos) {
        return (
            <div className="fixed inset-0 bg-black/80 z-[99999] flex items-center justify-center p-4">
                <div className="w-full max-w-2xl bg-[#131a2e] border-4 border-[#d4af37] p-8 retro-window animate-pulse shadow-lg">
                    <h2 className="text-[#d4af37] text-sm sm:text-lg mb-6">{activeChaos.title}</h2>
                    <div className="text-[10px] sm:text-xs leading-loose mb-8 text-gray-300">
                        {activeChaos.text}
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {activeChaos.choices.map((c, i) => (
                            <button key={i} className="retro-btn text-[9px] sm:text-[10px] flex items-center justify-center" onClick={() => handleChaosAction(c)}>
                                {c.rewarded && <span className="inline-block mr-2 bg-yellow-600 text-white text-[8px] px-1 rounded-sm">AD</span>}
                                {c.text}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (activePress) {
        return (
            <div className="fixed inset-0 bg-black/85 z-[99999] flex items-center justify-center p-4">
                <div className="w-full max-w-2xl bg-[#131a2e] border-4 border-[#d4af37] p-8 retro-window">
                    <h2 className="text-[#d4af37] text-sm sm:text-lg mb-6 flex items-center gap-4">
                        <span className="text-2xl">🎤</span> ПРЕСС-КОНФЕРЕНЦИЯ
                    </h2>
                    <div className="text-[10px] sm:text-xs leading-loose my-8 text-gray-300 italic overflow-hidden">
                        « {activePress.question} »
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {activePress.answers.map((a, i) => (
                            <button key={i} className="retro-btn text-[9px] sm:text-[10px] flex items-center justify-center" onClick={() => handlePressAction(a)}>
                                {a.rewarded && <span className="inline-block mr-2 bg-yellow-600 text-white text-[8px] px-1 rounded-sm">AD</span>}
                                {a.text}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return null;
};
