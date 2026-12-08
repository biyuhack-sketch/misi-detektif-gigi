import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink:'#172B4D', brand:'#246BCE', mint:'#DDF7E8', butter:'#FFF2C7', rose:'#FFE3EE' }, boxShadow: { soft:'0 16px 45px rgba(29,65,111,.09)' } } }, plugins: [] };
export default config;
