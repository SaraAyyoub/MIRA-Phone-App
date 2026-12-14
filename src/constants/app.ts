import Constants from 'expo-constants';

export const APP_VERSION: string | null = Constants.expoConfig?.version ?? null;
