// Builds the single-file entry: src/* -> index.html (the 1MBgame upload is just this file)
import{readFileSync as r,writeFileSync as w,readdirSync,existsSync}from'fs';
const promo=process.argv.includes('--promo'),studio=promo||process.argv.includes('--studio');
const S=f=>r(new URL('src/'+f,import.meta.url),'utf8');
const font=r(new URL('src/font.woff2',import.meta.url)).toString('base64');
const glsl=S('rat.glsl').split('\n').map(l=>l.trim()).filter(Boolean).join('\n');
/* rendered assets (src/assets/*.webp, made by the studio) are embedded as data URLs */
const AD=new URL('src/assets/',import.meta.url),ASSET={};
if((!studio||promo)&&existsSync(AD))for(const f of readdirSync(AD).sort())if(f.endsWith('.webp'))ASSET[f.slice(0,-5)]='data:image/webp;base64,'+r(new URL(f,AD)).toString('base64');
const js='const ASSET='+JSON.stringify(ASSET)+';\n'+['core.js','songs.js','songs2.js','engine.js','audio.js','art.js','art2.js'].map(S).join('\n')+'\nconst FS3='+JSON.stringify(glsl)+';\n'+['rat.js','bg.js','ui.js','play.js','result.js'].map(S).join('\n')+(studio?'\n'+r(new URL(promo?'tools/promo.js':'tools/studio.js',import.meta.url),'utf8'):'');
const html=`<!DOCTYPE html>
<!--
Ratbeat — a rhythm game for the 1MB game challenge.

MIT License

Copyright (c) 2026 tokky

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Music: every song is a public-domain composition, re-arranged and synthesized
live in the browser (no audio files).
Font: Rounded M+ 1c (M+ FONTS LICENSE — free to use, copy, modify and
redistribute, with or without modification).
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Ratbeat</title>
<meta name="claude:search" content="Ratbeat, a rat-radio rhythm game for the 1MB game jam. 69 public-domain songs in seven genres (Xmas, Classic, Stage, Folk, Kids, Japan, Variety) synthesized live with no audio files, three difficulties, a 3D highway, five dress-up 3D rats, a Christmas theme with snow, pause menu and settings.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%90%80%3C/text%3E%3C/svg%3E">
<style>
/* Rounded M+ 1c Black, subset to Latin (M+ FONTS LICENSE: free to use, copy, modify and redistribute) */
@font-face{font-family:RM;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900;font-display:block}
${S('style.css')}</style>
</head>
<body>
${S('body.html')}
<script>
{
'use strict';
${js}
}
</script>
</body>
</html>
`;
const out=promo?'tools/promo.html':studio?'tools/studio.html':'index.html',bytes=Buffer.byteLength(html);
w(new URL(out,import.meta.url),html);
console.log(out,(bytes/1024).toFixed(1)+' KB','('+bytes+' bytes, '+(bytes/1048576*100).toFixed(1)+'% of 1 MiB)',Object.keys(ASSET).join(' '));
if(!studio&&bytes>1048576){console.error('OVER 1 MiB');process.exit(1)}
