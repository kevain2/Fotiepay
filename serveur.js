// fotie pay - lecon 6
//le serveur backend
const express =require("express")
const app = express()
app.use(express.json())
// les articles fotie pay
let newVar = [
    {
        id:1,nom:"iphone 13 ",prix:400, categorie:"Tech",certifie :true, pays :"france"
    },
    {
        id:2,nom:"NIKE AIR MAX  ",prix:150, categorie:"Mode",certifie :true, pays :"Allemagne"
    },
    {
        id:3,nom:"sac louis vuitton ",prix:500, categorie:"Mode",certifie :true, pays :"USA"
    },
    {
        id:4,nom:"MacBook pro ",prix:1500, categorie:"Tech",certifie :true, pays :"USA"
    },
    {
        id:5,nom:"playstation 5",prix:560, categorie:"Tech",certifie :true, pays :"Ghana"
    }


] // route 1-page daccuiel
app.get ('/',function(req , res ){
    res.json({

        message :"Bienvenue sur FOTIE PAY !",
        version : "1.0.0",
        fondateur: "KEVAIN FOTIE SOP ",
        status:"En Ligne"

    })
})
// Route 2 - tous les articles
app.get ('/articles',function(req , res ){
    res.json({
        total:articles.length,
        articles:articles
    })
})
// route 3-un article par id
app.get ('/articles/:id',function(req , res ){
    let id = parseInt(req.params.id)
    let article= articles .find (function(a){
        return a.id ==id;
    });
    if (article)
        res.json (article)
    else{
        res.json ({
            erreur:"Article non trouve "})


    }
})
// Route 4 - Article par ctegorie
app.get('/categorie/:cat', function(req, res) {

    let cat = req.params.cat
      let resultats = newVar.filter(function(a){
        return a .categorie ==cat
    })
     res.json ({
         categorie:cat ,
         total:resultats.length,
         articles: resultats
    })
})
// Route 5 - Articles certifies
app.get ('/CERTIFIES',function(req , res ){
        let certifies = articles.filter(function(a){
            return a .certifie==true
        })
    res.json ({
        message :"Articles certifies FOTIEPAY",
         total :certifies.length,
        article:certifies
    })
})
// lancer le serveur
app.listen(3000, () => {
    console.log("FOTIE PAY serveur lance !")
    console.log(" ouvre :http://localhost:3000")
    console.log("Articles:http://localhost:3000/articles")
    console.log("Certifies:http://localhost:3000/certifies")
})