import axios from "axios";

const url1 = "http://localhost:3000/clothes";
const url2 = "http://localhost:3000/women";
const url3 = "http://localhost:3000/shoes";
const url4 = "http://localhost:3000/bags";
const url5 = "http://localhost:3000/hats";

export async function manData(){
    const res = await axios.get(url1)
    return res.data
}
export async function getManData(id) {
    const res = await axios.get(`${url1}/${id}`)
    return res.data
}


export async function womanData() {
    const respone = await axios.get(url2)
    return respone.data
}
export async function getWomanData(id) {
    const respone = await axios.get(`${url2}/${id}`)
    return respone.data
}


export async function shoesData() {
    const res = await axios.get(url3)
    return res.data
}
export async function getShoesData(id) {
    const res = await axios.get(`${url3}/${id}`)
    return res.data
}


export async function bagData() {
    const res = await axios.get(url4)
    return res.data
}
export async function getBagData(id) {
    const res = await axios.get(`${url4}/${id}`)
    return res.data
}


export async function hatData() {
    const res = await axios.get(url5)
    return res.data
}
export async function getHatData(id){
    const res = await axios.get(`${url5}/${id}`)
    return res.data
}