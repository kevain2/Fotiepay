// Fotie pay _lecon 5
// connexion a la base de donnees mongodb
const{ MongoClient }= require ("mongodb")
// ta connexion mongoDb
const url ="mongodb+srv://kevain_bd_user:Merci2023@cluster0.d78oo6z.mongodb.net/?appName=Cluster0"
const client = new MongoClient(url)
// Fonction principale
async function main() {
    await client.connect()
    console.log("Connected to MongoDB!")
    //la base de donnees  Fotie pay
    const db =client .db ("fotiepay")
    const articles=db.collection("articles")
    // Ajouter des articles
    await articles.insertMany([{
        nom: "iphone 13 128Go",
        prix: 400,
        categorie: "Tech",
        vendeur: "dassi signe",
        pays: "Allemagne",
        certifie: true


    },
        {
            nom: "NIke air max 95",
            prix: 250,
            categorie: "mode",
            vendeur: "thomas k.",
            pays: "Allemagne",
            certifie: true


        },
        {
            nom: "sac louis vuitton",
            prix: 500,
            categorie: "mode",
            vendeur: "sofia m. ",
            pays: "Italie",
            certifie: true
        }
])
    console . log ("3 articles sauvergardes dans MongoDb!")
    //lire tous les articles
    const tous = await articles.find({}).toArray()
    console.log("articles dans la base de donnees ;")
    tous.forEach(function (article) {
        console.log("-" +article.nom+"-"+article.prix +"EUR")
    })
    await client.close()
    console.log("connexion fermee!")
}
main()

