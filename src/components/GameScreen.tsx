import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../store/GameContext';
import { chaosEvents, pressEvents, transferPlayers } from '../data';
import { showRSYAFullscreen, showRSYARewarded, playSound } from '../ads';
import { YandexAdBlock } from './YandexAdBlock';

export const GameScreen = () => {
    const { state, updateState, logs, addLog, setActiveChaos, setActivePress } = useGame();
    const [tab, setTab] = useState<'manager' | 'transfer' | 'club' | 'chaos'>('manager');
    const logRef = useRef<HTMLDivElement>(null);

    // Scroll to bottom of log
    useEffect(() => {
        if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }, [logs]);

    // Helpers
    const getTeamRating = () => {
        if (state.players.length === 0) return 40;
        return Math.floor(state.players.reduce((s, p) => s + p.rating, 0) / state.players.length);
    };

    const runMatchLogic = () => {
        playSound('crowd');
        
        let salary = state.players.reduce((s, p) => s + p.salary, 0);
        let budget = state.budget - salary;
        
        let income = (state.stadiumLevel * 80000) + (state.academyLevel * 50000) + (state.fanShopLevel * 100000) + (state.sponsorLevel * 200000);
        budget += income;

        if (salary > 0) addLog(`💸 Алименты и штрафы: ${salary}`);
        addLog(`💰 Донаты и казинычи: ${income}`);

        let chance = (state.spirit * 0.25 + state.fans * 0.10 + getTeamRating() * 0.45 + state.teamStamina * 0.15) / 100;
        if (state.bitterBoost) chance += 0.15;
        chance = Math.max(0.05, Math.min(0.95, chance));

        const roll = Math.random();
        let wins = state.wins, draws = state.draws, losses = state.losses, pts = state.leaguePoints, 
            press = state.boardPressure, fans = state.fans, spirit = state.spirit;

        if (roll < chance) {
            wins++; pts += 3; press -= 5; budget += 300000; fans += 5; spirit += 3;
            addLog('🏆 ПОБЕДА! Чат спамит ГГ.');
            playSound('win');
        } else if (roll < chance + 0.2) {
            draws++; pts += 1; budget += 100000;
            addLog('🤝 НИЧЬЯ. Ну хоть не слили катку.');
        } else {
            losses++; press += 10; spirit -= 15; fans -= 10; budget -= 100000;
            addLog('💀 ПОРАЖЕНИЕ! Тренер ливает из реальности.');
            playSound('lose');
            if (losses % 3 === 0) showRSYAFullscreen('R-A-123456-2'); // Показ интерстишела за частые лузы
        }

        // Random events
        if (Math.random() < 0.4) {
            setActiveChaos(chaosEvents[Math.floor(Math.random() * chaosEvents.length)]);
        } else if (Math.random() < 0.45) {
            setActivePress(pressEvents[Math.floor(Math.random() * pressEvents.length)]);
        }

        updateState({
            budget, wins, draws, losses, leaguePoints: pts, boardPressure: press,
            fans, spirit, matches: state.matches + 1, hunger: state.hunger + 10, teamStamina: state.teamStamina - 15,
            boostMatches: state.boostMatches > 0 ? state.boostMatches - 1 : 0,
            bitterBoost: state.boostMatches - 1 > 0
        });
    };

    return (
        <div className="w-full flex-1 flex flex-col h-screen max-w-[1400px] mx-auto p-2 sm:p-4 animate-opacity">
            
            <header className="retro-window p-4 mb-4 flex flex-col sm:flex-row items-center justify-between border-[3px]">
                <h1 className="text-[#d4af37] text-xs sm:text-sm uppercase tracking-widest pl-2">Maddy Football Manager</h1>
                <div className="text-[8px] sm:text-[10px] text-gray-500 mt-2 sm:mt-0 uppercase">Режим РСЯ</div>
            </header>

            <div className="bg-[#111827] border-[3px] border-[#d4af37] overflow-hidden whitespace-nowrap relative h-10 flex items-center mb-4">
                <div className="absolute whitespace-nowrap animate-[tickerMove_24s_linear_infinite] text-[8px] sm:text-[10px] text-gray-300 left-full">
                    📺 МЯЧтв: «Команда Мэддисона не может найти мяч на 3D поле.» &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🍺 Фанаты выпили всё пиво в радиусе 10км от стадиона. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🏆 Тренер заявил, что футбол - это скам. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 💰 Руководители клуба ушли в казино вместе со спонсорами.
                </div>
            </div>

            <main className="grid grid-cols-1 md:grid-cols-[180px_1fr] md:grid-cols-[240px_1fr] gap-4 flex-1 min-h-0">
                <aside className="retro-window p-4 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-y-auto">
                    {['manager', 'transfer', 'club', 'chaos'].map(t => (
                        <button key={t} onClick={() => setTab(t as any)} 
                                className={`retro-btn min-w-[120px] md:min-w-0 md:w-full font-mono text-[8px] sm:text-[10px] text-left px-2 sm:px-4 !py-3 sm:!py-4 ${tab === t ? 'bg-[#273352] border-[#d4af37]' : ''}`}>
                            {t === 'manager' && '⚽ КОМАНДА'}
                            {t === 'transfer' && '💰 ТРАНСФЕРЫ'}
                            {t === 'club' && '🏟 ДОМ'}
                            {t === 'chaos' && '📺 ХАОС'}
                        </button>
                    ))}
                    
                    {/* Размещение рекламного блока РСЯ в сайдбаре */}
                    <div className="hidden md:block mt-8">
                         <YandexAdBlock blockId="R-A-123456-4" />
                    </div>
                </aside>

                <section className="retro-window p-6 overflow-y-auto retro-scrollbar pb-24">
                    {tab === 'manager' && (
                        <div className="animate-opacity relative">
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
                                {[
                                    { label: '💰 БЮДЖЕТ', val: state.budget },
                                    { label: '⚡ ДУХ', val: state.spirit },
                                    { label: '❤️ ФАНАТЫ', val: state.fans },
                                    { label: '🍗 ГОЛОД', val: state.hunger },
                                    { label: '💤 ВЫНОСЛ.', val: state.teamStamina },
                                    { label: '🏆 СЕЗОН', val: state.season },
                                    { label: '📊 МЕСТО', val: state.leaguePlace },
                                    { label: '⭐ ОЧКИ', val: state.leaguePoints }
                                ].map((s, i) => (
                                    <div key={i} className="bg-[#111827] border-[3px] border-[#39425e] p-3 text-shadow-gold text-[8px] sm:text-[10px]">
                                        <div className="text-gray-400 mb-2 whitespace-nowrap overflow-hidden text-ellipsis">{s.label}</div>
                                        <span className="text-[#d4af37] font-semibold text-xs sm:text-base block mt-2">{s.val}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                                <button className="retro-btn !bg-[#16301d] !border-[#4ade80]" onClick={runMatchLogic}>⚽ СТРИМИТЬ МАТЧ</button>
                                <button className="retro-btn" onClick={() => { if(state.budget >= 100000) { updateState({budget: state.budget-100000, hunger: state.hunger - 40, spirit: state.spirit + 15 }); addLog('🍺 Команда залилась пенным.') } }}>🍺 ПЕННОЕ (100k)</button>
                                <button className="retro-btn flex items-center justify-center flex-col" onClick={() => {
                                    showRSYARewarded('R-A-123456-3', () => {
                                        updateState({ bitterBoost: true, boostMatches: 3, spirit: state.spirit + 20, hunger: state.hunger - 30, fans: state.fans + 5, budget: state.budget + 200000 });
                                        addLog('🎰 КРУТАНУЛ СЛОТ ЗА РЕКЛАМУ!');
                                    });
                                }}>
                                   <div className="relative z-10 block flex items-center gap-2">🎰 КАЗИНО AD</div>
                                </button>
                                <button className="retro-btn" onClick={() => { updateState({teamStamina: state.teamStamina+35, budget: state.budget - 50000}); addLog('🛌 Тренер спит, тима отдыхает.') }}>🛌 СОН (50k)</button>
                            </div>

                            <div ref={logRef} className="bg-[#111827] border-[3px] border-[#39425e] h-48 overflow-y-auto p-4 text-[8px] sm:text-[10px] leading-loose text-gray-300 retro-scrollbar font-mono space-y-4">
                                {logs.map((l, i) => <div key={i}>{l}</div>)}
                            </div>
                        </div>
                    )}

                    {tab === 'transfer' && (
                        <div>
                             <h2 className="text-[#d4af37] text-sm mb-6">РЫНОК</h2>
                             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-10">
                                 {transferPlayers.map(p => (
                                     <div key={p.name} className="bg-[#111827] border-[3px] border-[#39425e] p-4 text-[9px] hover:-translate-y-1 transition-transform group">
                                         <h3 className="text-[#d4af37] mb-2">{p.name}</h3>
                                         <p className="text-gray-400 mb-1">Рейтинг: <span className="text-white">{p.rating}</span></p>
                                         <p className="text-gray-400 mb-1">Талант: <span className="text-white whitespace-nowrap overflow-hidden text-ellipsis block">{p.trait}</span></p>
                                         <p className="text-gray-400 mb-1">Цена: <span className="text-yellow-500">{p.price}</span></p>
                                         <button className="retro-btn w-full mt-4 !p-3 group-hover:border-[#d4af37]" onClick={() => {
                                             if (state.budget >= p.price && !state.players.find(x => x.name === p.name)) {
                                                playSound('win');
                                                updateState({ budget: state.budget - p.price, players: [...state.players, p], reputation: state.reputation + 5 });
                                                addLog(`✅ Куплен ${p.name}`);
                                             }
                                         }}>КУПИТЬ</button>
                                     </div>
                                 ))}
                             </div>
                             
                             <h2 className="text-[#d4af37] text-sm mb-6">МОЙ СОСТАВ</h2>
                             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-10">
                                 {state.players.length === 0 ? <div className="text-[10px] text-gray-500">У ВАС НЕТ ИГРОКОВ</div> : state.players.map(p => (
                                     <div key={p.name} className="bg-[#111827] border-[3px] border-[#39425e] p-4 text-[9px]">
                                         <h3 className="text-red-400 mb-2">{p.name}</h3>
                                         <button className="retro-btn w-full mt-2 !p-3 !bg-gray-800 text-gray-400" onClick={() => {
                                             updateState({ budget: state.budget + Math.floor(p.price * 0.7), players: state.players.filter(x => x.name !== p.name) });
                                             addLog(`💰 Продан ${p.name}`);
                                         }}>ПРОДАТЬ за {Math.floor(p.price * 0.7)}</button>
                                     </div>
                                 ))}
                             </div>
                        </div>
                    )}

                    {tab === 'club' && (
                        <div>
                             <h2 className="text-[#d4af37] text-sm mb-6">ИНФРАСТРУКТУРА</h2>
                             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                 {[
                                     { n: '🛋 БАЗА (С ДИВАНОМ)', l: state.stadiumLevel, c: 600000, a: () => { updateState({ stadiumLevel: state.stadiumLevel + 1, budget: state.budget - (state.stadiumLevel * 600000), fans: state.fans + 10 }); } },
                                     { n: '💻 СТРИМЕРСКАЯ', l: state.academyLevel, c: 500000, a: () => { updateState({ academyLevel: state.academyLevel + 1, budget: state.budget - (state.academyLevel * 500000), reputation: state.reputation + 5 }); } },
                                     { n: '🍺 ПИВНОЙ ЛАРЁК', l: state.fanShopLevel, c: 700000, a: () => { updateState({ fanShopLevel: state.fanShopLevel + 1, budget: state.budget - (state.fanShopLevel * 700000), fans: state.fans + 15 }); } },
                                     { n: '🎰 КАЗИНО-КОНТРАКТ', l: state.sponsorLevel, c: 1000000, a: () => { updateState({ sponsorLevel: state.sponsorLevel + 1, budget: state.budget - (state.sponsorLevel * 1000000), reputation: state.reputation - 10, spirit: state.spirit - 5 }); } }
                                 ].map((u, i) => (
                                     <div key={i} className="bg-[#111827] border-[3px] border-[#39425e] p-6 text-[10px]">
                                         <h3 className="text-[#d4af37] mb-4 text-xs">{u.n}</h3>
                                         <p className="mb-2 text-gray-400">Уровень: <span className="text-white">{u.l}</span></p>
                                         <button className="retro-btn w-full mt-4" onClick={() => {
                                             if (state.budget >= u.l * u.c) { u.a(); addLog(`Улучшено: ${u.n}`); } else { addLog('❌ НЕДОСТАТОЧНО ДЕНЕГ'); }
                                         }}>УЛУЧШИТЬ ({u.l * u.c})</button>
                                     </div>
                                 ))}
                             </div>
                        </div>
                    )}

                    {tab === 'chaos' && (
                        <div>
                             <h2 className="text-[#d4af37] text-sm mb-6 flex items-center">
                                 <span className="text-xl mr-3">📺</span> ВНУТРИ КЛУБА
                             </h2>
                             <div className="bg-[#111827] border-[3px] border-[#39425e] p-6 min-h-[300px]">
                                 <p className="text-[10px] text-gray-500 italic text-center mt-10">Тут тихо... слишком тихо.</p>
                                 <YandexAdBlock blockId="R-A-123456-5" className="mt-8" />
                             </div>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};
