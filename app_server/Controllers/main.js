const index = (req,res)=>{
    res.render('index',{title:"ok its working "})
}
const index1 = (req,res)=>{
    res.render('index',{title:"ok its working priya"})
}
module.exports={index,index1}