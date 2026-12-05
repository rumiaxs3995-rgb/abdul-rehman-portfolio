import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=fileURLToPath(new URL('./dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json'};
const port=Number(process.env.PORT||4173);
createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost');let path=resolve(root,'.'+decodeURIComponent(url.pathname));if(!path.startsWith(root)&&path!==root.slice(0,-1)){res.writeHead(403).end();return;}if(url.pathname==='/')path=resolve(root,'index.html');if(!statSync(path).isFile()){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});if(req.method==='HEAD')res.end();else createReadStream(path).pipe(res);}catch{res.writeHead(404).end('Not found');}}).listen(port,'127.0.0.1',()=>console.log(`Abdul Rehman portfolio: http://localhost:${port}`));
