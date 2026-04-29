
const path = require('path');

 exports.getProducts = (req, res) => {
    res.sendFile(path.join(__dirname, '../VIEW/product.html'));
}

exports.postProduct = (req, res) => {
    res.send('Product created successfully');
}