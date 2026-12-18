import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#00c2ff")(`
𐋅𐌀𐌍Ɀ𐋄𐌙ⱿⱿ 𐌁𐌀𐌉𐌋𐌍𐌄Ꮤ
`));
console.log(chalk.hex("#00c2ff")("Hanzxyzz — a Baileys For WhatsApp Web library\n"));
console.log(chalk.gray("Stay updated with the latest Hanzxyzz & Baileys news:"));
console.log(chalk.cyan("https://t.me/hanzxyzz\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
