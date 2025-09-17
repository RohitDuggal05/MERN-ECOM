import { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import { useParams } from "react-router";

const SingleProduct = () => {
    const { productsId } = useParams();
    const [products, setProducts] = useState({});

    useEffect(() => {

        if (productsId) {
            fetch(`https://dummyjson.com/products/${productsId}`)
                .then(res => res.json())
                .then((products)=>{
                    setProducts(products);
                });
                
        }
    },[productsId])
                    console.log(products);

    return (
        <>
        {/* <label>Tile={products?.title}</label><br/><br/>
        <label>Description={products?.description}</label>
        <h1>byvvkvkuvk</h1> */}
<Card style={{ width: '18rem' }}>
  <Card.Img variant="top" src={products.images} />
  <Card.Body>
    <Card.Title>{products?.title}</Card.Title>
    <Card.Text>{products?.description}</Card.Text>
    <Button variant="primary">Go somewhere</Button>
  </Card.Body>
</Card>

        </>
    )
}
export default SingleProduct;