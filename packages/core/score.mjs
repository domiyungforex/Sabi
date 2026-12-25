export const INGREDIENTS={
 niacinamide:[9,1,"oil, spots, barrier"],salicylic:[8,3,"unclogs pores"],ceramide:[9,0,"barrier repair"],
 hyaluronic:[8,0,"hydration"],azelaic:[8,2,"spots + acne"],panthenol:[8,0,"soothing"],glycerin:[7,0,"hydration"],
 retinol:[9,5,"renewal, can irritate"],"vitamin c":[8,2,"brightness"],fragrance:[0,7,"irritation risk"],
 "alcohol denat":[1,7,"drying"],hydroquinone:[5,8,"professional guidance only"],mercury:[0,10,"dangerous — avoid"],
 steroid:[0,10,"not for face without clinician"],"coconut oil":[4,6,"can clog pores"],"shea butter":[7,2,"rich moisture"]};
export function scoreIngredients(text=""){
 const s=text.toLowerCase();let help=0,harm=0;const found=[];
 for(const[name,[hp,hm,note]]of Object.entries(INGREDIENTS))if(s.includes(name)){help+=hp;harm+=hm;found.push({name,help:hp,harm:hm,note})}
 const fit=(help+harm)?Math.round(100*help/(help+harm)):0;
 return{fit,help,harm,found,verdict:fit>=80?"Great for your skin":fit>=60?"Good with care":fit>=40?"Mixed — patch test":"Avoid / high risk"};
}
export function routine(type,concern){
 const base={ "Pimples / acne":["Gentle cleanser","Salicylic acid 3x weekly","Oil-free moisturiser","SPF daily"],
 "Dark spots":["Gentle cleanser","Niacinamide daily","Moisturiser","SPF daily"],
 "Oily shine":["Gel cleanser","Niacinamide","Gel moisturiser","Matte SPF"],
 "Dryness / peeling":["Cream cleanser","Ceramide moisturiser","Pause strong actives","SPF daily"],
 "Uneven tone":["Gentle cleanser","Vitamin C or niacinamide","Moisturiser","SPF daily"]};
 return{skinType:type,concern,steps:base[concern]||base["Pimples / acne"]};
}
