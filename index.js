const express = require('express')
const path = require('path')
const port = 2024;
const app = express()
const epxhbs = require('express-handlebars')


const hbs =  epxhbs.create({
    extname : '.handlebars',
    defaultLayout : 'main',
    layoutsDir : path.join(__dirname,'views/layouts') 
})

app.engine('handlebars',hbs.engine)
app.set('view engine', 'handlebars')


app.use('/',require(path.join(__dirname,"router/routes.js")))

app.use(express.static(path.join(__dirname,'static')))
app.listen(port,() => {
    console.log(`The blogexpress app run at http://localhost:${port}`)
})

