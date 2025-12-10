const express = require('express')
const middleware = require('./middleware')
const recipes = require('./recipes.json')
const error = require('./errorMiddleware')
const app = express()
const port = 8000

app.get('/recipes', middleware, (req, res) => {

    try {
        const { page, skip, limit, searchTerm } = req.context

        let results = recipes

        if (page) {
            results = results.slice(skip, skip + limit)
        }

        if (searchTerm) {
            results = results.filter(s => (
                s.name.toLowerCase().includes(searchTerm.toLowerCase())
            ))
        }


        res.status(200).json({
            data: results
        })
    
    } catch (error) {
        new ErrorHanlder("Something went wrong", 500)
    }

})

app.use(error)

app.listen(port, () => {
    console.log("Server running on " + port)
})