export const isDev = process.env.NODE_ENV === 'development';

export const isProd = !isDev;

export const baseName = '';

const assetBasePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export const prefixImages = baseName + assetBasePath;

export const protocol = isDev ? 'http' : 'https';
