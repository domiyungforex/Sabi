const {scoreIngredients}=require("../_score");
module.exports=async(req,res)=>{const code=req.query.code;
const r=await fetch("https://world.openbeautyfacts.org/api/v2/product/"+encodeURIComponent(code)+".json?fields=code,product_name,brands,ingredients_text,image_front_url,categories");
const j=await r.json();const p=j.product;
if(!p)return res.status(404).json({error:"product not found",code});
res.status(200).json({code:p.code,name:p.product_name,brand:p.brands,ingredients:p.ingredients_text||"",
image:p.image_front_url||null,score:scoreIngredients(p.ingredients_text||""),source:"Open Beauty Facts"})};
