export default function Header({cartCount})
{
    return(<div className="header">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuWxNBY6PCoTGG1Pyg75cxUPBpqeHosjQWPw&s"></img>
        <h2> React Demo App</h2>
        <p>Cart Item Count:{cartCount}</p>
    </div>);
}