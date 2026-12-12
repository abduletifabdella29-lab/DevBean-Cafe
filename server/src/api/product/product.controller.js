import { getAllProducts, getAllCategories, getProductById } from './product.service'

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