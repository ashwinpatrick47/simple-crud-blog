import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

let posts = [];

app.get("/", (req,res) => {
    res.render("index.ejs", { posts });
});

app.post("/create", (req,res)=> {
    const newPost={
        id: posts.length + 1,
        title: req.body.title,
        content: req.body.content
    };
    posts.push(newPost);
    console.log(req.body);
    res.redirect("/");
});

app.post("/delete", (req,res) => {
    const toDelete = Number(req.body.id);
    posts = posts.filter(posts => posts.id != toDelete);
    res.redirect("/");

});

app.get("/edit/:id", (req,res) => {
    const findMyPost = Number(req.params.id);
    const post = posts.find(p => p.id === findMyPost);
    if(!post){
        return res.redirect("/");
    }
    res.render("edit.ejs", {post});
});

app.post("/edit/:id", (req,res) => {
    const findMyPost = Number(req.params.id);
    const post = posts.find(p => p.id === findMyPost);
    if(post){
        post.title = req.body.title;
        post.content = req.body.content;
    }

    res.redirect("/");
});



app.listen(port,() =>{
    console.log(`Connected to port ${port}`);
});


