import { CircleCheck } from 'lucide-react';
import React from 'react';
import { toast, ToastContainer } from 'react-toastify';

const PriceCart = ({price}) => {
    const Buy = () => {
        toast("Order Successful")
    }
    return (
        <div className='shadow-sm shadow-indigo-500 px-18 py-8 rounded-2xl space-y-3'>
            <img className='w-96 mx-auto rounded-2xl' src={price.image} alt="" />
            <h2 className='text-3xl font-bold '>{price.name}</h2>
            <p className='text-base '>{price.description}</p>
            <p className='text-base text-[#605dff]'>Price : {price.price} {price.currency}</p>
            <p className='text-base '>{price.type}</p>
            {
                price.features.map((feature, index) => <p key={index} className='flex gap-3 items-center'><CircleCheck className='text-green-500'></CircleCheck>{feature}</p>)
            }
            <button onClick={() => Buy()} className='btn btn-primary mt-3'>Buy Now</button>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default PriceCart