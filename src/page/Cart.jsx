import React, { useEffect, useState } from 'react'
import { discount, findTotal } from '../components/method'
import { IoTrashOutline } from "react-icons/io5";
import PayModal from './PayModal';

export default function Cart() {
    const [isCart, setIsCart] = useState([])
    const [showPay, setShowPay] = useState(false)
    useEffect(() =>{
        let data = JSON.parse(localStorage.getItem("cart")) || []
        setIsCart(data)
    },[])

    const payment = isCart.reduce((sum, item) => {
      return (sum + (discount(item.price) * item.stock))
    },0)

    const updateQty = (index, change) => {
      const newCart = [...isCart]
            newCart[index].stock += change;
            if(newCart[index].stock < 1) {
              newCart[index].stock = 1;
            }
            setIsCart(newCart);
            localStorage.setItem("cart", JSON.stringify(newCart));
    }
    const deleteItem = (index) => {
      const remove = [...isCart]
            remove.splice(index, 1)
            setIsCart(remove)
            localStorage.setItem("cart", JSON.stringify(remove))
    }
  return (
    <div className='w-[95%] lg:w-[90%] m-auto mt-10'>
      <div className='w-full lg:w-[60%] bg-gray-50 shadow rounded-lg overflow-hidden lg:m-auto'>
        <div className='bg-[#007f73] h-[40px] flex justify-between items-center px-4 text-white text-md font-semibold'>
            <div>Items</div>
            <div>Price</div>
            <div>Quantity</div>
            <div className='me-[20] lg:me-[50px]'>Total</div>
        </div>
        {isCart.map((value, index) => (
            <div className='flex w-[100%] justify-between items-center text-lg border-b-[1px] border-gray-300 hover:bg-gray-200 transition-all'>
                <div className='flex gap-1'>
                    <img src={value.image.img} className='h-[100px] lg:h-[120px]' alt="" />
                    <div className='text-red-500 flex flex-col justify-end mb-1 cursor-pointer'>
                      <IoTrashOutline onClick={() => {
                        if(confirm("Are you sure to delete?")){
                          deleteItem(index)           
                        }
                      }} />
                    </div>
                </div>
                <div className='me-[35px] lg:me-[55px]'>
                    ${discount(value.price).toFixed(2)}
                </div>
                <div className='me-[30px] lg:me-[40px] flex gap-2 text-gray-700 text-center'>
                    <button className='px-2 w-8 rounded-md bg-gray-300' onClick={() => updateQty(index, -1)}>-</button>
                    <span className='text-[15px] mt-[2px]'>{value.stock}</span>
                    <button className='px-2 w-8 rounded-md bg-gray-300' onClick={() => updateQty(index, 1)}>+</button>
                </div>
                <div className='me-[10] lg:me-[43px]'>${findTotal(discount(value.price), value.stock).toFixed(2)}</div>
            </div>
        ))}
      </div>
      <div className='w-full lg:w-[50%] lg:m-auto flex justify-between items-center text-lg border-b border-gray-300 pb-2'>
        <div className='mt-3 text-2xl font-bold text-yellow-500'>TOTAL</div>
        {/* <div className='border-b-2 border-dotted border-gray-700 w-full mt-5'></div> */}
        <div className='mt-3 text-2xl text-yellow-500'>${payment.toFixed(2)}</div>
      </div>
      <div className='flex justify-center'>
        <button className='px-2 py-1 w-32 bg-black text-white rounded-lg border-0 outline-0 hover:bg-[#007f73] transition-all duration-200 mt-8'
                onClick={() => setShowPay(true)} >
          Pay Now
        </button>
      </div>
      <PayModal show={showPay} onClose={() => setShowPay(false)}
        clearCart = {() => {
          localStorage.removeItem("cart")
          setIsCart([])
          window.dispatchEvent(new Event("cartUpdate"))
        }}
        total={payment} />
    </div>
  )
}
