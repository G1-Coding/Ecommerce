// import axios from "axios";

// const url1 = "http://localhost:3000/clothes";
// const url2 = "http://localhost:3000/women";
// const url3 = "http://localhost:3000/shoes";
// const url4 = "http://localhost:3000/bags";
// const url5 = "http://localhost:3000/hats";

// export async function manData(){
//     const res = await axios.get(url1)
//     return res.data
// }
// export async function getManData(id) {
//     const res = await axios.get(`${url1}/${id}`)
//     return res.data
// }


// export async function womanData() {
//     const respone = await axios.get(url2)
//     return respone.data
// }
// export async function getWomanData(id) {
//     const respone = await axios.get(`${url2}/${id}`)
//     return respone.data
// }


// export async function shoesData() {
//     const res = await axios.get(url3)
//     return res.data
// }
// export async function getShoesData(id) {
//     const res = await axios.get(`${url3}/${id}`)
//     return res.data
// }


// export async function bagData() {
//     const res = await axios.get(url4)
//     return res.data
// }
// export async function getBagData(id) {
//     const res = await axios.get(`${url4}/${id}`)
//     return res.data
// }


// export async function hatData() {
//     const res = await axios.get(url5)
//     return res.data
// }
// export async function getHatData(id){
//     const res = await axios.get(`${url5}/${id}`)
//     return res.data
// }


import axios from "axios";

// ប្រើប្រាស់ Relative Path ទៅរក file រួមតែមួយគត់នៅក្នុង public/data.json
const DATA_URL = "/data.json";

// --- ជំនួយការ៖ ទាញយកទិន្នន័យរួមពី data.json ---
async function getAllData() {
    const res = await axios.get(DATA_URL);
    return res.data; // វានឹងហៅទិន្នន័យធំទាំងមូលមក
}

// ==================== MAN / CLOTHES ====================
export async function manData() {
    const data = await getAllData();
    return data.clothes || []; // ទាញយក array ពីគន្លឹះ "clothes"
}

export async function getManData(id) {
    const data = await getAllData();
    const clothesList = data.clothes || [];
    // ស្វែងរកផលិតផលណាដែលមាន id ដូចនឹង id ដែលផ្ញើមក (ដូរ id ទៅជា String ដើម្បីការពារការខុស Type)
    return clothesList.find(item => String(item.id) === String(id)) || null;
}

// ==================== WOMAN ====================
export async function womanData() {
    const data = await getAllData();
    return data.women || [];
}

export async function getWomanData(id) {
    const data = await getAllData();
    const womenList = data.women || [];
    return womenList.find(item => String(item.id) === String(id)) || null;
}

// ==================== SHOES ====================
export async function shoesData() {
    const data = await getAllData();
    return data.shoes || [];
}

export async function getShoesData(id) {
    const data = await getAllData();
    const shoesList = data.shoes || [];
    return shoesList.find(item => String(item.id) === String(id)) || null;
}

// ==================== BAGS ====================
export async function bagData() {
    const data = await getAllData();
    return data.bags || [];
}

export async function getBagData(id) {
    const data = await getAllData();
    const bagsList = data.bags || [];
    return bagsList.find(item => String(item.id) === String(id)) || null;
}

// ==================== HATS ====================
export async function hatData() {
    const data = await getAllData();
    return data.hats || [];
}

export async function getHatData(id) {
    const data = await getAllData();
    const hatsList = data.hats || [];
    return hatsList.find(item => String(item.id) === String(id)) || null;
}