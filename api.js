import { showMessage } from "./script.js"

const API_KEY = 'bef2d0617b5f472995bc14f77058dd8f'
const BASE_URL = 'https://newsapi.org/v2'

export async function getNews() {
    showMessage('Loading...')
    try{
        const getNewsDataApi = await
            fetch(`${BASE_URL}/top-headlines?country=us&apiKey=${API_KEY}`)
        return getNewsDataApi.json()
    }catch (error) {
        console.log(error)
    }
}

export async function getSearchNews(query) {
    showMessage('Loading...')
    try{
        const getNewsDataApi = await
            fetch(`${BASE_URL}/everything?q=${query}&apiKey=${API_KEY}`)
        return getNewsDataApi.json()
    }catch (error) {
        console.log(error)
    }
}