import YahooFinance from 'yahoo-finance2';
// @ts-ignore
const yf = new YahooFinance();
yf.quote('KC=F').then(console.log).catch(console.error);
