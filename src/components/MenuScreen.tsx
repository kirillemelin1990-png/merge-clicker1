import React, { useState } from 'react';
import { useGame } from '../store/GameContext';
import { YandexAdBlock } from './YandexAdBlock';
import { playSound } from '../ads';

export const MenuScreen = () => {
    const { updateState, setScreen } = useGame();
    const [char, setChar] = useState('');
    const [team, setTeam] = useState('СПОРТАК');

    const chars = [
        { id: 'premium', name: 'ПРЕМИУМ МЭД', img: './premium.png' },
        { id: '2011', name: 'КУДА ПРЕШЬ', img: './kudapresh.png' },
        { id: 'scuf', name: 'JOE PEACH', img: './joepeach.png' },
    ];

    const start = () => {
        if (!char) {
            playSound('lose');
            return alert('ВЫБЕРИ ОБРАЗ MADDY');
        }
        playSound('click');
        updateState({ character: char, team });
        setScreen('quest');
    };

    return (
        <div className="w-full max-w-4xl mx-auto mt-4 sm:mt-10 p-4 sm:p-10 retro-win-classic animation-show">
            <h2 className="mb-4 sm:mb-8 text-[#d4af37] text-sm sm:text-lg">ВЫБОР MADDY</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 text-white">
                {chars.map(c => (
                    <div 
                        key={c.id}
                        className={`bg-[#1a1f2e] border-[3px] border-[#39425e] p-4 text-center cursor-pointer transition-transform hover:scale-105 hover:border-[#d4af37] ${char === c.id ? 'border-[#d4af37] bg-[#232c45] scale-105' : ''}`}
                        onClick={() => { playSound('click'); setChar(c.id); }}
                        onMouseEnter={() => playSound('hover')}
                    >
                        <img src={c.img} alt={c.name} className="mx-auto mb-4 w-32 h-32 object-cover opacity-80" />
                        <span className="text-[10px] sm:text-xs leading-tight block uppercase">{c.name}</span>
                    </div>
                ))}
            </div>

            <h2 className="mb-4 sm:mb-8 text-[#d4af37] text-sm sm:text-lg">ВЫБОР КЛУБА</h2>
            <select 
                className="w-full bg-[#1d2742] border-[3px] border-[#39425e] text-white p-4 text-[10px] sm:text-xs mb-6 hover:border-[#d4af37] outline-none"
                value={team} 
                onChange={e => setTeam(e.target.value)}
                onFocus={() => playSound('hover')}
            >
                <option>СПОРТАК</option>
                <option>ДАНИМО</option>
                <option>ЛОКОbus</option>
                <option>ЗЕНИТУС</option>
            </select>

            <button className="retro-btn w-full text-xs sm:text-sm" onMouseEnter={() => playSound('hover')} onClick={start}>СТАРТ ИГРЫ</button>
            
            <YandexAdBlock blockId="R-A-123456-1" className="mt-8" />
        </div>
    );
};
