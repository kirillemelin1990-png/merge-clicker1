import React, { useEffect, useRef, useState } from 'react';

/**
 * Блок для отображения RTB рекламы Яндекса (РСЯ).
 * Инструкция:
 * 1. Зарегистрируйтесь в Рекламной Сети Яндекса.
 * 2. Создайте RTB-блок для вашего сайта (в кабинете появится идентификатор вида R-A-XXXXXX-1).
 * 3. Передайте этот идентификатор в свойство blockId.
 */
export function YandexAdBlock({ blockId, className }: { blockId: string, className?: string }) {
    const isLoaded = useRef(false);
    
    // Уникальный ID для контейнера, сохраняем его чтобы не менялся при ре-рендерах
    const [containerId] = useState(`yandex_rtb_${blockId}_${Math.random().toString(36).substring(2, 9)}`);

    useEffect(() => {
        // Рендерим рекламу один раз
        if (!isLoaded.current && window.yaContextCb) {
            window.yaContextCb.push(() => {
                // Проверяем, существует ли контейнер (защита от React Strict Mode)
                const containerEl = document.getElementById(containerId);
                if (containerEl && window.Ya?.Context?.AdvManager) {
                    try {
                        window.Ya.Context.AdvManager.render({
                            renderTo: containerId,
                            blockId: blockId,
                            onError: (err: any) => {
                                console.log('[РСЯ] Ошибка загрузки баннера:', err, 'Блок:', blockId);
                            }
                        });
                    } catch (e) {
                        console.error('[РСЯ] Ошибка инициализации:', e);
                    }
                }
            });
            isLoaded.current = true;
        }
    }, [blockId, containerId]);

    return (
        <div className={`my-4 flex flex-col ${className || ''}`}>
            <p className="text-gray-500 text-[10px] uppercase font-sans tracking-widest text-center mb-1">
                Реклама (Блок РСЯ)
            </p>
            <div 
                id={containerId} 
                className="w-full flex items-center justify-center border-2 border-dashed border-[#39425e] bg-[#111827] min-h-[150px] relative overflow-hidden"
            >
                {/* Заглушка на случай пока реклама не загружена или отключена адблоком */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center pointer-events-none">
                    <span className="text-[#39425e] text-xs font-sans">Место для баннера {blockId}</span>
                    <br />
                    <span className="text-[#39425e] text-[8px] font-sans mt-2 block">
                        Вставьте реальный ID блока из РСЯ вместо заглушки
                    </span>
                </div>
            </div>
        </div>
    );
}
