import { getAllProducts, getAllCategories, getProductById } from './product.service.js'

function httpError(status, message) {
    const err = new Error(message)
    err.status = status
    return err  
}

export async function getProducts(req, res) {
    const products = await getAllProducts()

    res.json(products)
}

export async function getCategories(req, res) {
    const categories = await getAllCategories()

    res.json(categories)
}

export async function getProduct(req, res) {
    const id = Number(req.params.id)

    if(!Number.isInteger(id) || id < 1) {
        throw httpError(400, 'product id must be a positive number')
    }

    const product = await getProductById(id)

    if(!product) {
        throw httpError(404, 'Product not found')
    }

    res.json(product)
}