import { AppTheme } from '../types';

export interface ThemePalette {
  bg: string;
  card: string;
  primary: string;
  primaryHover: string;
  decor: string;
  decorLight: string;
  text: string;
  muted: string;
  border: string;
  badgeBg: string;
  nameKk: string;
  nameRu: string;
}

export const THEME_CONFIG: Record<AppTheme, ThemePalette> = {
  pink: {
    bg: '#FFF5F8',
    card: '#FFFFFF',
    primary: '#AC456B',
    primaryHover: '#963659',
    decor: '#FAD5E3',
    decorLight: '#FFF0F5',
    text: '#403440',
    muted: '#735E73',
    border: '#FAD5E3',
    badgeBg: '#FDF0F5',
    nameKk: '«Қызғылт арман»',
    nameRu: '«Розовая мечта»',
  },
  blue: {
    bg: '#F2F8FF',
    card: '#FFFFFF',
    primary: '#386BA6',
    primaryHover: '#2B5586',
    decor: '#D5E8FA',
    decorLight: '#F0F6FD',
    text: '#303E50',
    muted: '#5B6E85',
    border: '#D5E8FA',
    badgeBg: '#EDF5FD',
    nameKk: '«Көгілдір әлем»',
    nameRu: '«Лазурный мир»',
  },
};

export const getTheme = (theme: AppTheme): ThemePalette => THEME_CONFIG[theme] || THEME_CONFIG.pink;
