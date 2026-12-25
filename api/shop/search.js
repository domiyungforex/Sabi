const {scoreIngredients}=require("../_score");
module.exports=async(req,res)=>{const q=req.query.q||"skincare";
const r=await fetch("https://world.openbeautyfacts.org/cgi/search.pl?search_terms="+encodeURIComponent(q)+"&search_simple=1&action=process&json=1&page_size=24&fields=code,product_name,brands,ingredients_text,image_front_small_url");
const j=await r.json();
const items=(j.products||[]).filter(p=>p.product_name).map(p=>({code:p.code,name:p.product_name,brand:p.brands,
image:p.image_front_small_url||null,ingredients:p.ingredients_text||"",score:scoreIngredients(p.ingredients_text||"")}));
res.status(200).json({query:q,count:j.count,items,source:"Open Beauty Facts"})};
