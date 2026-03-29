import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({model, carts, setCarts}) => {

    const [subscribed, setSubscribed] = useState(false)
    
    const handleSubsScription = () => {
        setSubscribed(true)

        const ifFound = carts.find((item) => item.id === model.id)
        if(ifFound){
            toast.error("Item already in cart!")
            return
        }
        
        setCarts([...carts, model])
        toast.success(`${model.title} added to cart`)
    }
    
    return (
        <div>
            <div className="shadow-lg rounded-lg border border-zinc-300 overflow-hidden">
                <div className="flex justify-center items-center h-56 bg-zinc-200 ">
                    <img className='h-40 w-40 object-contain' src={model.image} alt="" />
                </div>
                <div className="p-4 space-y-3">
                    <h1 className='text-2xl font-bold'>{model.title}</h1>
                    <p>{model.description}</p>
                    <p className='text-2xl font-bold'>${model.price}/Month</p>

                    <button onClick={handleSubsScription} className='btn w-full bg-red-500 text-white rounded-lg mt-5'>
                        {subscribed ? 'Subscribed' : "Subscribe Now"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModelCard;