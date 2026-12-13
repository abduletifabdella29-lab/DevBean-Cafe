import { Router } from 'express'
import { getProducts, getCategories, getProduct } from './product.controller.js'

const router = Router()

router.get('/', getProducts)