import { getAllProducts, getAllCategories, getProductById } from './product.service'

function httpError(status, message) {
    const err = new Error(message)
    err.status = status
    return err  
}