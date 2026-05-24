import React, { createContext, useContext, useState, useEffect } from 'react';
import { GameState, Player, ScreenType, ChaosEvent, PressEvent } from '../types';
import { playSound } from '../ads';

export const INITIAL_STATE: GameState = {
    budget: 1000000,
    spirit: 50,
    fans: 50,
    hunger: 20,
    teamStamina: 100,
    scandal: 0,
    reputation: 50,
    boardPressure: 0,
    wins: 0,
    losses: 0,
    draws: 0,
    matches: 0,
    season: 1,
    leaguePoints: 0,
    leaguePlace: 10,
    stadiumLevel: 1,
    academyLevel: 1,
    fanShopLevel: 1,
    sponsorLevel: 1,
    players: [],
    bitterBoost: false,
    boostMatches: 0,
    tutorialCompleted: false,
    team: 'СПОРТАК',
    character: 'premium'
};

interface AppContextType {
    screen: ScreenType;
    setScreen: (s: ScreenType) => void;
    state: GameState;
    updateState: (updates: Partial<GameState>) => void;
    logs: string[];
    addLog: (text: string) => void;
    
    // UI Popups
    activeChaos: ChaosEvent | null;
    setActiveChaos: (e: ChaosEvent | null) => void;
    activePress: PressEvent | null;
    setActivePress: (e: PressEvent | null) => void;
    
    // Core Actions
    clampStats: (s: GameState) => GameState;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [screen, setScreen] = useState<ScreenType>('menu');
    const [state, setState] = useState<GameState>(INITIAL_STATE);
    const [logs, setLogs] = useState<string[]>(['Добро пожаловать в самый нестабильный клуб мира.']);
    
    const [activeChaos, setActiveChaos] = useState<ChaosEvent | null>(null);
    const [activePress, setActivePress] = useState<PressEvent | null>(null);

    // Initial Load
    useEffect(() => {
        const saved = localStorage.getItem('maddy_save_v2');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setState(parsed);
                if (parsed.tutorialCompleted) {
                    setScreen('game');
                }
            } catch(e) {}
        }
    }, []);

    // Save Game
    useEffect(() => {
        if (state.tutorialCompleted) {
            localStorage.setItem('maddy_save_v2', JSON.stringify(state));
        }
    }, [state]);

    const clampStats = (s: GameState): GameState => {
        return {
            ...s,
            spirit: Math.max(0, Math.min(100, s.spirit)),
            fans: Math.max(0, Math.min(100, s.fans)),
            hunger: Math.max(0, Math.min(100, s.hunger)),
            teamStamina: Math.max(0, Math.min(100, s.teamStamina)),
            reputation: Math.max(0, Math.min(100, s.reputation)),
            boardPressure: Math.max(0, s.boardPressure)
        };
    };

    const updateState = (updates: Partial<GameState>) => {
        setState((prev) => clampStats({ ...prev, ...updates }));
    };

    const addLog = (text: string) => {
        setLogs(prev => [...prev, text]);
    };

    return (
        <AppContext.Provider value={{
            screen, setScreen,
            state, updateState,
            logs, addLog,
            activeChaos, setActiveChaos,
            activePress, setActivePress,
            clampStats
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useGame = () => {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error("useGame must be inside AppProvider");
    return ctx;
};
