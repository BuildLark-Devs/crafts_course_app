/**
 * The shared vocabulary.
 *
 * `core` imports nothing and names no craft, material, occasion or decoration. Every other layer
 * depends on this one; it depends on none of them (constitution principle I, rule R1).
 */
export * from './content/index';
export * from './i18n/index';
export * from './validation/index';
