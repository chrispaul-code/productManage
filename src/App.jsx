import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Products from './component/Products'

function App() {
  const [count, setCount] = useState(0)


  const[data,setData]=useState([])

  const [name,setName]=useState("");
  const [price,setPrice]=useState("");
  const [quntity,setQuntity]=useState("")
  const [category,setCatergory]=useState("Electronics")

  const [editIndex, setEditIndex]=useState(null)


  const handleProducts=(e)=>{
    e.preventDefault();

    if(!name || !price || !quntity){
        alert('every field in required ')
        return;
    }


    const product ={name,price,quntity,category};


    if(editIndex != null){
      const updateProduct=[...data];
      updateProduct[editIndex]=product;
      setData(updateProduct)
      setEditIndex(null)
    }else{
      setData([...data,product])
    }
    
    console.log(product)
    console.log(data)
    


    clearData()

  }

  function clearData(){
    setName("");
    setCatergory("Electronics");
    setPrice("");
    setQuntity("")
  }

  const handleUpdate=(index)=>{
    const product=data[index]

    console.log(product)
   
    setName(product.name);
    setCatergory(product.category);
    setPrice(product.price);
    setQuntity(product.quntity)

    setEditIndex(index)


  }

  const handleDelete =(index)=>{
    const updata=data.filter((item,i)=> i!=index);
    setData(updata);
  }

  

  return (
    <>
    <div className=' m-5 '>
     <div  className='bg-amber-200 flex    justify-center p-[20px]  '>
        <h1 className='font-bold text-3xl   '>Product Mangement </h1>
      </div>

      <div>
        <form className=''>
          <input  className="inputField" value={name}  onChange={(e)=>setName(e.target.value)} placeholder="Product Name"></input>
          <input className="inputField" type='number' value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="Price" ></input>
          <input className="inputField" type='number' value={quntity} onChange={(e)=>setQuntity(e.target.value)} placeholder="Quntity"  ></input>

          <select value={category} onChange={(e)=> setCatergory(e.target.value)}  className="inputField"id="category">
           <option value="Electronics">Electronics</option>
           <option value="Clothing">Clothing</option>
           <option value="Grocery">Grocery</option>
           <option value="Accessories">Accessories</option>
        </select>

        </form>

        <button id="btn" onClick={(e)=>handleProducts(e)} className='bg-blue-400 w-full p-2 border-2 rounded-2xl hover:bg-blue-500'>{editIndex != null ? 'Update Product':"Add Product"}</button>
        </div>
     </div>

     {data.map((items,index)=>(
       <Products  key={index} product={items} index={index} onDelete={handleDelete} onUpdate={handleUpdate} />
     ))}
    </>
  )
}

export default App
