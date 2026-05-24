import React from 'react';
import { AppProvider, useGame } from './store/GameContext';
import { MenuScreen } from './components/MenuScreen';
import { QuestScreen } from './components/QuestScreen';
import { GameScreen } from './components/GameScreen';
import { Popups } from './components/Popups';

const AppRouter = () => {
    const { screen } = useGame();
    return (
        <>
            <div className="crt-overlay"></div>
            <div className="scanlines"></div>
            
            <div className="relative z-10 w-full h-full min-h-screen flex flex-col">
                {screen === 'menu' && <MenuScreen />}
                {screen === 'quest' && <QuestScreen />}
                {screen === 'game' && <GameScreen />}
            </div>
            
            <Popups />
        </>
    );
};

export default function App() {
  return (
    <AppProvider>
        <AppRouter />
    </AppProvider>
  );
}
