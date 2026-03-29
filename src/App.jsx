import { Suspense, useState } from 'react'
import './App.css'
import Banner from './component/Banner'
import Footer from './component/Footer'
import NavBar from './component/Navbar'
import Models from './component/Models'
import Cart from './component/Cart'

const getModel = async () => {
  const res = await fetch('/models.json')
  return res.json()
}

function App() {
  const modelsPromise = getModel()
  const [activeTab, setActiveTab] = useState('model')
  const [carts, setCarts] = useState([])
  console.log(carts)

  return (
    <>
      <NavBar></NavBar>
      <Banner />

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent">

        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Models" onClick={()=> setActiveTab('model')} defaultChecked />

        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label={`cart (${carts.length})`} onClick={()=> setActiveTab('cart')} />
      </div>

      {activeTab === 'model'? <Suspense fallback={<p className='flex justify-center items-center p-20'><span className="loading loading-spinner loading-xl "></span></p>}>
        <Models modelsPromise={modelsPromise} carts={carts} setCarts={setCarts}></Models>
      </Suspense> : <Cart carts={carts} setCarts={setCarts}></Cart>}

      


      <Footer />
    </>
  )
}

export default App
