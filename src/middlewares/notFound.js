module.exports = (req, res) =>{

    res.status(400).json({
        success: false,
        message : "Page ou ressource inexistante",
        data: null
    });

};


