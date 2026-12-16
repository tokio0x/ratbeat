// Asset studio server (local only): serves tools/studio.html and saves rendered assets into src/assets/.
import{createServer}from'http';import{readFileSync,writeFileSync,existsSync}from'fs';
const root=new URL('..',import.meta.url),P=8797;
createServer((q,s)=>{const u=new URL(q.url,'http://x');
  if(q.method=='POST'&&u.pathname=='/save'){const n=u.searchParams.get('n')||'';if(!/^[a-z0-9_-]+\.(webp|png|json|webm)$/.test(n)){s.writeHead(400);return s.end('bad name')}
    const b=[];q.on('data',c=>b.push(c));q.on('end',()=>{const d=Buffer.concat(b);writeFileSync(new URL((n.endsWith('.webm')?'promo/':'src/assets/')+n,root),d);console.log('saved',n,d.length);s.end(String(d.length))});return}
  const f=u.pathname=='/'?'tools/studio.html':u.pathname=='/promo'?'tools/promo.html':u.pathname.slice(1);const p=new URL(f,root);
  if(!/^(tools|src\/assets)\/[\w.-]+$/.test(f)||!existsSync(p)){s.writeHead(404);return s.end()}
  s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.webp')?'image/webp':'application/octet-stream','cache-control':'no-store'});s.end(readFileSync(p))
}).listen(P,'127.0.0.1',()=>console.log('studio on http://127.0.0.1:'+P));
