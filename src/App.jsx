
import { Suspense } from 'react';
import './App.css'
import Navbar from './assets/component/navbar/navbar'
import Price from './assets/component/price/price'
import Chart from './assets/component/chart/chart';

const prices = fetch('price.json').then(res => res.json());
function App() {
  return (
    <>
    <Navbar></Navbar>
    <Suspense fallback = {<section className='w-11/12 mx-auto flex justify-center items-center min-h-screen'><span className="loading loading-spinner loading-xl"></span></section>}>
      <Price key={prices.id} prices = {prices}></Price>
    </Suspense>
    <Chart></Chart>
    </>
  )
}

export default App
