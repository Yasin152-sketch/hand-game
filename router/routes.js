const express =  require('express')
const path = require('path')
const data = require("../data/data.js")


const router = express.Router()

router.get('/',(req,res) => {
  res.render('home')
})

router.get('/blog',(req,res) => {
    res.render('bloghome', {
        data : data
    })
})

router.get('/blogpost/:slug',(req,res) => {
   
    const myblog = data.find((e) => {
        return e.slug === req.params.slug
    })
    
    if(!myblog) {
        res.status(404).send("your blog is not found!")
    }

    res.render('blog',{
        title : myblog.title,
        content : myblog.content
    })
 
    // if(!myblog) {
    //     res.status(404).send("your blog is not found!")
    // }

    // res.render('blog', {
    //     title : myblog.title,
    //     content : myblog.content
    // })

    // console.log(myblog)
})

// router.get('/blog',(req,res)=> {
//     res.render('blog', {
//         data : data
//     })
//     console.log(data)
// })

router.get('/data',(req,res) => {
    res.sendFile(path.join(__dirname,"../data/data.js"))
})

router.get('/user/:name',(req,res) => {
    res.send(`Hello ${req.params.name}, how was going your day?`)
})



module.exports = router

