const http=require('http'),fs=require('fs')
http.createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname.replace(/^\/(rbbrandedmerch\/)?/,'')||'index.html'
 const mime={css:'text/css',js:'text/javascript',html:'text/html',webp:'image/webp',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2'}[path.split('.').pop()]
 if(!mime||! /^(assets\/)?[\w.-]+$/.test(path)||!fs.existsSync(path)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'})
 fs.createReadStream(path).pipe(res)
}).listen(4177,'127.0.0.1',()=>console.log('Ready'))
