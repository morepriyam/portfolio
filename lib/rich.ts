export type LinkText = { text: string; href: string };

export type Rich = string | readonly (string | LinkText)[];
