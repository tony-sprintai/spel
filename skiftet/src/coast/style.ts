export const style = `
#coast{--gold:#ffda8b;--mint:#89edd7;--glass:linear-gradient(135deg,#102f33fa,#10272df7);font:14px/1.45 system-ui;color:#fffbeb;font-variant-numeric:tabular-nums}
#coast [hidden]{display:none!important}
#coast canvas{position:fixed;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#coast canvas:active{cursor:grabbing}
#coast button,#coast select{color:inherit;background:#f8f2d50d;border:1px solid #d5f9e630;font:600 13px system-ui;padding:9px 12px;border-radius:6px;cursor:pointer}
#coast select{background:#1e4144;max-width:100%}
#coast button:hover:not(:disabled),#coast button:focus-visible,#coast select:focus-visible{background:#346361;outline:1px solid var(--mint);outline-offset:1px}
#coast button.on{background:#19594e;color:#b8ffdf;border-color:#76d8ad}
#coast button:disabled{opacity:.52;cursor:default}
#coast button.primary{background:linear-gradient(#ffdf9a,#edb85e);color:#32220f;font-size:16px;border-color:#ffe796;padding:12px 20px}
#coast button.primary:hover{background:#ffedc3}
#coast .glass{background:var(--glass);box-shadow:0 10px 32px #07181a52,inset 0 0 0 1px #ffdfa949;border-radius:13px}
#coast .veil{position:fixed;inset:0;display:grid;align-items:center;background:linear-gradient(90deg,#091b23b0,transparent 71%);padding:clamp(12px,4vw,70px);overflow:auto}
#coast .sheet{width:min(440px,100%);padding:clamp(18px,2.4vw,34px);display:grid;gap:14px}
#coast .row{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
#coast .split{justify-content:space-between}
#coast .kicker{color:var(--gold);font-size:11px;font-weight:750;letter-spacing:.21em;text-transform:uppercase}
#coast h1,#coast h2,#coast h3{margin:0;color:#ffedc4;font:normal 40px/1.09 Georgia,serif}
#coast h2{font-size:26px}
#coast h3{font-size:21px}
#coast p{margin:0;color:#d4e4dd}
#coast small{color:#b5cec8;font-size:12px}
#coast .modes{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}
#coast .rule{padding:10px 0;border-block:1px solid #e8dfb434}
#coast .bar{position:fixed;inset:10px 12px auto;display:flex;align-items:center;gap:10px;justify-content:space-between;padding:9px 14px;flex-wrap:wrap}
#coast .bar button{padding:7px 10px}
#coast .ticker{position:fixed;left:50%;transform:translateX(-50%);top:81px;background:#10292dee;text-align:center;padding:8px 18px;border:1px solid #f9dfa372;border-radius:8px;max-width:94%;width:max-content;box-shadow:0 5px 16px #13211d38}
#coast .alert{color:#ffdc91}
#coast .docks{position:fixed;bottom:10px;left:12px;right:12px;display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:end;pointer-events:none}
#coast .dock{padding:11px 14px;pointer-events:auto}
#coast .stats{font-size:13px;color:#ffefbe}
#coast .commands{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:8px}
#coast .commands button{position:relative;padding:6px 1px;line-height:1.15;font-size:12px}
#coast .commands small{display:block;color:#dbddc7;font-weight:400;font-size:11px;margin-top:4px}
#coast .commands button[aria-disabled=true]{color:#a7b6af;background:#001d2138}
#coast .commands button.done{color:#8cecc3}
#coast .commands button.offer{border-color:var(--gold);color:var(--gold)}
#coast .status{color:var(--mint);margin-top:5px;font-size:13px}
#coast .tag{position:fixed;transform:translate(-50%,-100%);background:#193433ef;color:#a6f1cc;border-radius:6px;padding:4px 9px;pointer-events:none;white-space:nowrap;box-shadow:0 3px 12px #0003;font-weight:600;font-size:12px}
#coast .tag.danger{background:#702e20;color:#fff4cb}
#coast .caption{position:fixed;right:20px;bottom:16px;background:#142b2aca;padding:5px 12px;border-radius:6px;color:#e3ede3}
#coast .report{margin:auto;width:min(670px,100%)}
#coast .log{max-height:27vh;overflow:auto;line-height:1.85}
#coast .log time{display:inline-block;width:55px;color:var(--gold)}
#coast .maprow{display:flex;gap:8px;flex-wrap:wrap}
#coast figure{margin:0;flex:1;min-width:110px;text-align:center}
#coast svg{display:block;width:100%;border-radius:5px}
#coast .record{color:var(--mint)}
@media(max-width:1050px){#coast .ticker{top:112px}#coast .commands{grid-template-columns:repeat(4,1fr)}#coast .bar{gap:4px}#coast .dock{padding:8px}}
@media(max-width:760px){#coast .docks{grid-template-columns:1fr;max-height:43vh;overflow:auto;pointer-events:auto;gap:5px}#coast .bar{padding:6px;gap:3px}#coast .bar button{font-size:11px;padding:5px 7px}#coast .bar h3,#coast .caption{display:none}#coast .ticker{top:127px;font-size:12px}#coast .sheet{margin:auto}#coast .commands{grid-template-columns:repeat(4,1fr)}#coast .tag{font-size:10px}}
@media(max-height:570px){#coast .docks{max-height:39vh;overflow:auto;pointer-events:auto}#coast .ticker{display:none}}
`;
