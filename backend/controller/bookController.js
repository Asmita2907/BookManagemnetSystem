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
        //book-model class
        if (bookdata) {
            return res.status(200).json({ Message: "book added successfully", Success: true })
        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ Message: "internal server error", Success: false })

    }
}

//find all books
const handleBookListController = async (req, res) => {
    try {
        console.log(1);
        const booklist = await book.find({});
        //book.deleteone({_id:data.Id})
        console.log(2);

        if (booklist) {
            return res.status(200).json({
                Message: "book  details fetched successfully", Success: true,
                BookList: booklist,
                TotalBooks: booklist.length
            })
        }
        return res.status(400).json({ Message: "details not fetched successfully", Success: false })
    } catch (err) {
        return res.status(500).json({ Message: err.message, Success: false })
    }
}

//find one
const handleBookFindController = async (req, res) => {
    try {
        const data = req.body;
        console.log(data);
        const b = await book.findById(data.Id);

        if (b) {
            return res.status(200).json({
                Message: "book  find successfully", Success: true,
                Book: b
            })
        }
        return res.status(400).json({ Message: "book not found", Success: false })
    } catch (err) {
        return res.status(500).json({ Message: err.message, Success: false })
    }
}

//deleteone
const handleBookDeleteController = async (req, res) => {
    try {
        const data = req.body;
        console.log(data);
        const d = await book.deleteOne({ _id: data.Id })

        if (d.deletedCount === 0) {
            return res.status(404).json({
                Message: "book not found",
                Success: false
            });
        }
        return res.status(200).json({
            Message: "Book Deleted Successfully",
            Success: true
        });

    } catch (err) {
        return res.status(500).json({ Message: err.message, Success: false })
    }
}

//update
const handleBookUpdateController = async (req, res) => {
    try {
        const data = req.body;

        const u = await book.updateOne(
            { _id: data.Id },
            { $set: data }
        );

        if (u.modifiedCount === 0) {
            return res.status(400).json({
                Message: "book not found or not updated",
                Success: false
            });
        }

        return res.status(200).json({
            Message: "Book Updated Successfully",
            Success: true
        });

    } catch (err) {
        return res.status(500).json({
            Message: err.message,
            Success: false
        });
    }
};
module.exports = { handleBookController, handleBookListController, handleBookFindController, handleBookDeleteController, handleBookUpdateController }