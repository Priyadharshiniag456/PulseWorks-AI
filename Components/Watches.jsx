import Card from "./Card";
function Watches(){
    return(
        <>
        <h1>Watches</h1>
        <div className="Card">
        <Card price="$400" name="Casio" image="https://images.pexels.com/photos/9413426/pexels-photo-9413426.jpeg" />
    
    <Card price="$500" name="Fossil" image="https://images.pexels.com/photos/13695976/pexels-photo-13695976.jpeg"/>
<Card price="$600" name="Tissot" image="https://images.pexels.com/photos/4863073/pexels-photo-4863073.jpeg"/>
</div>    
        </>
    )
}
export default Watches;