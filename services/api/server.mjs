import http from "node:http";import fs from "node:fs";import path from "node:path";
import {fileURLToPath} from "node:url";
import {scoreIngredients,routine} from "../../packages/core/score.mjs";
const root=path.dirname(fileURLToPath(import.meta.url));
const web=path.join(root,"../../apps/web/index.html");
const scans=[],products=[];
const send=(r,c,o)=>{r.writeHead(c,{"content-type":"application/json"});r.end(JSON.stringify(o))};
const body=req=>new Promise(r=>{let d="";req.on("data",c=>d+=c);req.on("end",()=>r(d?JSON.parse(d):{}))});
http.createServer(async(req,res)=>{try{
 if(req.url==="/"){res.writeHead(200,{"content-type":"text/html"});return res.end(fs.readFileSync(web))}
 if(req.url==="/api/health")return send(res,200,{ok:true,app:"sabiskin",version:"1.0.0"});
 if(req.url==="/api/scan"&&req.method==="POST"){const b=await body(req);
  const report={id:"scan_"+Date.now(),at:new Date().toISOString(),overall:78,
   metrics:{hydration:85,acne:50,texture:91,barrier:89},routine:routine(b.skinType||"Combination",b.concern||"Pimples / acne"),
   note:"Demo metrics until camera model trained. No fake diagnosis."};
  scans.unshift(report);return send(res,201,report)}
 if(req.url==="/api/product/score"&&req.method==="POST"){const b=await body(req);
  const result={barcode:b.barcode||null,name:b.name||null,...scoreIngredients(b.ingredients||"")};
  products.unshift(result);return send(res,200,result)}
 if(req.url==="/api/history")return send(res,200,{scans,products});
 if(req.url.startsWith("/api/product/barcode/")){
  const code=decodeURIComponent(req.url.split("/").pop());
  const r=await fetch("https://world.openbeautyfacts.org/api/v2/product/"+encodeURIComponent(code)+".json?fields=code,product_name,brands,ingredients_text,image_front_url,categories");
  const j=await r.json();const p=j.product||null;
  if(!p)return send(res,404,{error:"product not found in Open Beauty Facts",code});
  return send(res,200,{code:p.code,name:p.product_name,brand:p.brands,ingredients:p.ingredients_text||"",
   image:p.image_front_url||null,categories:p.categories||"",score:scoreIngredients(p.ingredients_text||""),
   source:"Open Beauty Facts"})}
 if(req.url.startsWith("/api/shop/search")){
  const q=new URL(req.url,"http://x").searchParams.get("q")||"skincare";
  const r=await fetch("https://world.openbeautyfacts.org/cgi/search.pl?search_terms="+encodeURIComponent(q)+
   "&search_simple=1&action=process&json=1&page_size=24&fields=code,product_name,brands,ingredients_text,image_front_small_url");
  const j=await r.json();
  const items=(j.products||[]).filter(p=>p.product_name).map(p=>({code:p.code,name:p.product_name,brand:p.brands,
   image:p.image_front_small_url||null,ingredients:p.ingredients_text||"",
   score:scoreIngredients(p.ingredients_text||"")}));
  return send(res,200,{query:q,count:j.count,items,source:"Open Beauty Facts"})}
 if(req.url==="/api/suggested")return send(res,200,{items:[
  {name:"Gentle Gel Cleanser",fit:92,sponsored:false},{name:"Niacinamide Serum",fit:90,sponsored:true},
  {name:"SPF 50 Matte",fit:88,sponsored:false}],rule:"Sponsored never changes score"});
 send(res,404,{error:"not found"});
}catch(e){send(res,500,{error:String(e)})}}).listen(8790,()=>console.log("SabiSkin http://localhost:8790"));
