module.exports = (req, res, next) => {

    try {
        let { page, limit, search } = req.query

        page = parseInt(page)
        limit = parseInt(limit)

        if(isNaN(page) || page < 0){
            page = 1;
        }

        if(isNaN(limit) || limit < 0){
            limit = 5;
        }

        let skip = (page - 1) * limit

        req.context = {
            page,
            limit,
            skip,
            searchTerm: search ? search.trim() : null
        }

        next()

    } catch (error) {
        return new ErrorHanlder("Invalid query parameters", 400)
    }

}