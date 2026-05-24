export interface Player {
    name: string;
    rating: number;
    trait: string;
    salary: number;
    scandal: number;
    stamina: number;
    price: number;
}

export interface GameState {
    budget: number;
    spirit: number;
    fans: number;
    hunger: number;
    teamStamina: number;
    scandal: number;
    reputation: number;
    boardPressure: number;
    wins: number;
    losses: number;
    draws: number;
    matches: number;
    season: number;
    leaguePoints: number;
    leaguePlace: number;
    stadiumLevel: number;
    academyLevel: number;
    fanShopLevel: number;
    sponsorLevel: number;
    players: Player[];
    bitterBoost: boolean;
    boostMatches: number;
    tutorialCompleted: boolean;
    team: string;
    character: string;
}

export interface ChaosEvent {
    title: string;
    text: string;
    choices: Array<{
        text: string;
        rewarded?: boolean;
        action: (updateState: (updates: Partial<GameState>) => void, state: GameState) => void;
    }>;
}

export interface PressEvent {
    question: string;
    answers: Array<{
        text: string;
        rewarded?: boolean;
        action: (updateState: (updates: Partial<GameState>) => void, state: GameState) => void;
    }>;
}

export type ScreenType = 'menu' | 'quest' | 'game';
