const API_URL = import.meta.env.VITE_API_URL

async function request(path) {
    const res = await fetch(`${API_URL}${path}`)
    const data = await res.json().catch(() => ({}))

    if(!res.ok) {
        const err = new Error(data.message || 'Something went wrong')
        err.status = res.status
        throw err
    }

    return data
}

export function fetchProducts() {
    return request('/products')
}

export function fetchCategories() {
    return request('/products/categories')
}

export function fetchProduct(id) {
    return request(`/products/${id}`)
}