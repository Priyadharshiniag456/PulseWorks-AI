function Card(props){
    console.log(props)
    return(
    <>
    <div className="box">
         <h1>{props.name}</h1> 
<img src={props.image} alt="" />        
<h3>{props.price}</h3>        
    </div>
    
    </>
    
)
}
export default Card;
