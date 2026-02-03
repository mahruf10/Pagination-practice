import React, { useEffect, useState } from 'react';
import { addToDb, deleteShoppingCart, getShoppingCart } from '../../utilities/fakedb';
import Cart from '../Cart/Cart';
import Product from '../Product/Product';
import './Shop.css';
import { Link,useLoaderData } from 'react-router-dom';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([])
    const loadedCart=useLoaderData()
    const [count,setCount]=useState(0)
    // const{count}=useLoaderData()
    const [itemPerPage,setitemPerPage]=useState(20)
    const [currentPage,setCurrentpage]=useState(0)
    // console.log(count)
    // const itemperpage=20
    const numberofpages=Math.ceil( count/itemPerPage )
const pages=[...Array(numberofpages).keys()]

//another way to create array

// const pages=[]
// for(let i = 0;i < numberofpages; i++){
//     page.push(i)
// }

useEffect(() => {
    setCart(loadedCart);
}, [loadedCart]);


useEffect(()=>{fetch('http://localhost:5000/productsCount')
    .then(res=>res.json())
    .then(data=>setCount(data.count))
},[])

    useEffect(() => {
        fetch(`http://localhost:5000/products?page=${currentPage}&size=${itemPerPage}`)
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [currentPage,itemPerPage]);

    // useEffect(() => {
    //     const storedCart = getShoppingCart();
    //     const savedCart = [];
    //     // step 1: get id of the addedProduct
    //     for (const id in storedCart) {
    //         // step 2: get product from products state by using id
    //         const addedProduct = products.find(product => product._id === id)
    //         if (addedProduct) {
    //             // step 3: add quantity
    //             const quantity = storedCart[id];
    //             addedProduct.quantity = quantity;
    //             // step 4: add the added product to the saved cart
    //             savedCart.push(addedProduct);
    //         }
    //         // console.log('added Product', addedProduct)
    //     }
    //     // step 5: set the cart
    //     setCart(savedCart);
    // }, [products])

    const handleAddToCart = (product) => {
        // cart.push(product); '
        let newCart = [];
        // const newCart = [...cart, product];
        // if product doesn't exist in the cart, then set quantity = 1
        // if exist update quantity by 1
        const exists = cart.find(pd => pd._id === product._id);
        if (!exists) {
            product.quantity = 1;
            newCart = [...cart, product]
        }
        else {
            exists.quantity = exists.quantity + 1;
            const remaining = cart.filter(pd => pd._id !== product._id);
            newCart = [...remaining, exists];
        }

        setCart(newCart);
        addToDb(product._id)
    }

    const handleClearCart = () => {
        setCart([]);
        deleteShoppingCart();
    }
const handleperpage=e=>{
    const items=parseInt(e.target.value)
        
    setitemPerPage(items)
    setCurrentpage(0)
    // console.log(items);
}


const handlecurrentpage=page=>{
    setCurrentpage(page)
}


  const handlePrev=()=>{
    if(currentPage!=0){
        setCurrentpage( currentPage - 1)
    }
  }
  const handlenext=()=>{
    if(pages.length -1  > currentPage)
    setCurrentpage( currentPage + 1)
  }
    return (
        <div className='shop-container'>
            <div className="products-container">
                {
                    products.map(product => <Product
                        key={product._id}
                        product={product}
                        handleAddToCart={handleAddToCart}
                    ></Product>)
                }
            </div>
            <div className="cart-container">
                <Cart
                    cart={cart}
                    handleClearCart={handleClearCart}
                >
                    <Link className='proceed-link' to="/orders">
                        <button className='btn-proceed'>Review Order</button>
                    </Link>
                </Cart>
            </div>
            <div className='pagination'>
                <button onClick={handlePrev}>Prev</button>
                {
                    pages.map(page=> <button
                         key={page}
                         className={currentPage===page ? 'selected':undefined}
                        onClick={()=>handlecurrentpage(page)}
                         >
                       
                            {page}</button>)
                }
                <button onClick={handlenext}>Next</button>
             
                <select value={itemPerPage} onChange={handleperpage} name="" id="">
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                </select>
            </div>
        
          
        </div>
    );
};

export default Shop;