module.exports=(req,res)=>res.status(200).json({items:[
{name:"Gentle Gel Cleanser",fit:92,sponsored:false},
{name:"Niacinamide Serum",fit:90,sponsored:true},
{name:"SPF 50 Matte",fit:88,sponsored:false}],rule:"Sponsored never changes score"});
