const express = require('express')
const { randomUUID } = require("crypto");
const products = require('./products')


const app = express();

// Define your port
const PORT = 3000;

//Define your middleware
app.use(express.json())


//Define your routes
app.get('/products', (req, res) => {
    res.status(200).json({
        count: products.length,
        users: products
    })
})


app.patch('/product/:id', (req, res) => {
    const {id} = req.params

    const productMatched = products.find(prod => prod.id === id)

    if(!productMatched) {
        return res.status(404).json({
            message: "Product not found"
        });
     }

     Object.assign(productMatched, req.body)

     //Modify the update time
     productMatched.updatedAt = new Date()

     res.status(200).json({
        message: "Product updated successfully",
        productMatched
     })
})


app.delete('/product/:id', (req, res) => {
    const {id} = req.params

    // Find the product's index in the array
  const productIndex = products.findIndex(
    product => product.id === id
  );

   // Check if product exists
  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  // Remove the product from the array
  const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: "Selected product deleted",
        product: deletedProduct[0]
    })
})


app.get('/product/:id', (req, res) => {
     const id = req.params.id

     const product = products.find(prod => prod.id === id);

     if(!product) {
        return res.status(404).json({
            message: "Product not found"
        });
     }
 
     res.status(200).json({
         product
     })
 })

app.post('/product', (req, res) => {
   const newProduct = {
    id: randomUUID(), 
    ...req.body,
    createdAt: new Date(),
    updatedAt: new Date()
    }

    products.push(newProduct)

    res.status(201).json({
        message: "Created successfully",
        product: newProduct
    })
})

//Define port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})