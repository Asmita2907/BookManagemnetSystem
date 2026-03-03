const book = require("../model/book");
const handleBookController = async (req, res) => {

    try {

        console.log(1)
        const data = req.body; //req.body contains user data sens from postman
        console.log(data);
        if (!data.BookTitle || !data.BookAuthor || !data.Price || !data.PublishDate) {
            return res.status(400).json({ Message: "all fields are required", Success: false })
        }

        const bookdata = await book.insertOne(data); //Sends data to MongoDB,Saves it inside books collection,Waits for result (await)
        
        if (bookdata) {
            return res.status(200).json({ Message: "book added successfully", Success: true })
        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ Message: "internal server error", Success: false })

    }
}
module.exports = handleBookController;