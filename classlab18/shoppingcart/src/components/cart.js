import './App.css';

const Cart = ({ cart, removeFromCart }) => {
    return (
        <div>
            <h1 className='apptitle'>Your Shopping Cart</h1>
            <section className='cartcontainer'>
                {cart.length === 0 && <p className='emptymsg'>Your Cart is empty.</p>}
                {cart.map((item) => ( 
                    <div key={item.id} className='cartitem'>
                        <img src={item.image} alt={item.name} className='cartitemimage' />
                        <p className='cartitemimage'>{item.name}</p>
                        <p className='cartitemprice'>Price: ${item.price} / lb /each</p>
                        <p className='cartitemquantity'>Quantity: {item.quantity}</p>
                        <p className='cartitemtotal'>Total: ${ (item.price * item.quantity)}</p>
                    </div>
                    ))}
            </section>
        </div>
    )
}