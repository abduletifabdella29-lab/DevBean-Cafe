import { Router } from 'express'
import { getProducts, getCategories, getProduct } from './product.controller.js'

const router = Router()

router.get('/', getProducts)
router.get('/categories', getCategories)   // must come before '/:id'
router.get('/:id', getProduct)

export default router