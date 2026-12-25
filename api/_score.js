const INGREDIENTS={niacinamide:[9,1],salicylic:[8,3],ceramide:[9,0],hyaluronic:[8,0],azelaic:[8,2],panthenol:[8,0],glycerin:[7,0],retinol:[9,5],"vitamin c":[8,2],fragrance:[0,7],"alcohol denat":[1,7],hydroquinone:[5,8],mercury:[0,10],steroid:[0,10],"coconut oil":[4,6],"shea butter":[7,2]};
function scoreIngredients(text=""){const s=String(text).toLowerCase();let help=0,harm=0;const found=[];
for(const[name,[hp,hm]]of Object.entries(INGREDIENTS))if(s.includes(name)){help+=hp;harm+=hm;found.push({name,help:hp,harm:hm})}
const fit=(help+harm)?Math.round(100*help/(help+harm)):0;
return{fit,help,harm,found,verdict:fit>=80?"Great for your skin":fit>=60?"Good with care":fit>=40?"Mixed — patch test":"Avoid / high risk"}}
module.exports={scoreIngredients};
