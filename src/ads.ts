export const playSound = (name: string) => {
    try {
        const audio = new Audio(`./${name}.mp3`);
        audio.play().catch(e => console.log('Audio error:', e));
    } catch {}
};

declare global {
    interface Window {
        yaContextCb: any[];
        Ya: any;
    }
}

/**
 * Вызов полноэкранной рекламы (Interstitial) РСЯ.
 * Для работы требуется создание блока Fullscreen в кабинете РСЯ.
 */
export const showRSYAFullscreen = (blockId: string, onReward?: () => void, onClose?: () => void) => {
    playSound('tv');
    
    let finished = false;
    const complete = () => {
        if (finished) return;
        finished = true;
        if (onClose) onClose();
        if (onReward) onReward();
    };

    if (window.yaContextCb && window.Ya?.Context?.AdvManager) {
        let loaded = false;
        
        // Таймаут на случай если блокировщик рекламы режет скрипт или сеть отвалилась.
        const fallback = setTimeout(() => {
            if (!loaded) complete();
        }, 3000);

        window.yaContextCb.push(() => {
            try {
                window.Ya.Context.AdvManager.render({
                    blockId: blockId,
                    type: 'fullscreen',
                    platform: 'touch',
                    onRender: () => {
                        loaded = true; // Реклама успешно отрендерилась
                        clearTimeout(fallback);
                    },
                    onError: (err: any) => {
                        console.error('RSYA Error:', err);
                        loaded = true;
                        clearTimeout(fallback);
                        complete(); // Пропустить показ если не загрузилась (например, неверный ID)
                    },
                    onClose: () => {
                        complete();
                    }
                });
            } catch (e) {
                loaded = true;
                clearTimeout(fallback);
                complete();
            }
        });
    } else {
        console.log(`[РЕКЛАМА] Заглушка показа полноэкранной рекламы (Блок ${blockId})`);
        setTimeout(() => {
            complete();
        }, 800);
    }
};

/**
 * Вызов рекламы с вознаграждением (Rewarded) РСЯ.
 * Требуется создание блока Rewarded в кабинете РСЯ.
 */
export const showRSYARewarded = (blockId: string, onReward: () => void, onClose?: () => void) => {
    playSound('tv');
    
    let rewarded = false;
    let finished = false;
    const complete = (forceReward: boolean = false) => {
        if (finished) return;
        finished = true;
        if (forceReward && !rewarded) {
             onReward(); 
        }
        if (onClose) onClose();
    };

    if (window.yaContextCb && window.Ya?.Context?.AdvManager) {
        let loaded = false;
        
        const fallback = setTimeout(() => {
            if (!loaded) complete(true); // Выдаем награду, если зависло
        }, 3000);

        window.yaContextCb.push(() => {
            try {
                window.Ya.Context.AdvManager.render({
                    blockId: blockId,
                    type: 'rewarded',
                    platform: 'touch',
                    onRender: () => {
                        loaded = true;
                        clearTimeout(fallback);
                    },
                    onReward: () => {
                        rewarded = true;
                        onReward();
                    },
                    onError: (err: any) => {
                        console.error('RSYA Error:', err);
                        loaded = true;
                        clearTimeout(fallback);
                        complete(true); // Реклама не загрузилась — выдаем награду чтобы игрок не застрял
                    },
                    onClose: () => {
                        complete(false); // Закрыл без досмотра
                    }
                });
            } catch (e) {
                loaded = true;
                clearTimeout(fallback);
                complete(true);
            }
        });
    } else {
        console.log(`[РЕКЛАМА] Заглушка показа видео с вознаграждением (Блок ${blockId})`);
        setTimeout(() => {
            onReward();
            complete(false);
        }, 1200);
    }
};
