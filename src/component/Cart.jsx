import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({ carts, setCarts }) => {

    const totalPrice = carts.reduce((sum, item) => sum + item .price, 0)

    const handlePayment = () => {
        setCarts([])
        toast.success("Payment Successful!")
    }
    const handleDelete = (item) => {
        const filteredArray = carts.filter(c => c.id !== item.id)
        setCarts(filteredArray)
    }
    
    return (
        <div className='p-10'>
            <h1 className='text-2xl font-bold'>Your Cart</h1>
            
            {
                carts.length === 0 ? <p className='flex justify-center items-center p-5 text-2xl font-semibold '>Cart is empty</p> : <div className="">
                    <div className="space-y-5 pt-5">
                {
                carts.map(item => <div key={item.id} className='flex justify-between items-center p-5 border rounded-lg'>
                    <div className="flex items-center gap-3  ">
                        <div className="">
                            <img className='w-20 h-20 object-contain' src={item.image} alt="" />
                        </div>
                        <div className="">
                            <h2 className='text-xl font-bold'>{item.title}</h2>
                        </div>
                    </div>

                    <div className="flex gap-10 items-center">
                        <div className="font-bold text-xl">
                            <p>{item.price}/Month</p>
                        </div>

                    <button onClick={() => handleDelete(item)} className='btn rounded-full btn-error'>X</button>
                    </div>
                </div>)
            }
            </div>

            <div className="flex justify-between bg-black text-white p-5 mt-5 rounded-lg text-2xl font-bold">
                <p>Total</p>
                <p>${totalPrice}</p>
            </div>

            <button onClick={handlePayment} className='btn w-full mt-5 bg-red-500 text-white text-xl py-5 rounded-lg'>Proceed to Checkout</button>
                </div>
            }
            
            
            
        </div>
    );
};

export default Cart;