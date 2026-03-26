import React, { use } from 'react';
import PriceCart from './priceCart';
const Price = ({prices}) => {
    const priceUse = use(prices)
    return (
        <section className='w-11/12 mx-auto mt-20'>
            <h1 className='text-5xl font-bold mb-10 text-center'>Our Products</h1>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
                {
                    priceUse.map(price => <PriceCart key={price.id} price = {price}></PriceCart>)
                }
            </div>
        </section>
    );
};

export default Price;