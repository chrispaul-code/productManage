import React from 'react'

const Products = ({product, index, onDelete, onUpdate}) => {

  

  return (
    <div className=' flex justify-center  ' >

       <div className=' flex p-5 w-[80%]  border-2 bg-amber-100' > 
           <p className='p-2 pr-[10%]'>{product.name}</p>
           <p className='p-2 pr-[10%] ' >{product.price}</p>
           <p className='p-2 pr-[10%] ' >{product.quntity}</p>
           <p className='p-2 pr-[10%]' >{product.category}</p>
        </div> 

        <div className='border-2 p-2 w-[150px] '>
            <button onClick={()=>onUpdate(index) } className='bg-green-400 rounded-md w-[100px] p-2'>Edit</button>
            <button onClick={()=>onDelete(index) } className='bg-red-400 rounded-md w-[100px] p-2' >Delete</button>
        </div>

      
    </div>
  )
}

export default Products
