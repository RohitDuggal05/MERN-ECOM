import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, FormControl, Row } from "react-bootstrap";
import NavbarComponent from "./navbar";
import { useNavigate, useSearchParams } from "react-router";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices";
import { removeFromCart } from "../redux/slices";

const Productpage = () => {
    const [data, setData] = useState([])
    const Navigate = useNavigate();
    const [searchparams, setSearchparams] = useSearchParams();
    const [items, setItems] = useState("")
    const find = searchparams.get("q") || ("");
    const [count, setCount] = useState("");
    const Dispatch = useDispatch();


    useEffect(() => {

        setItems(find);

        if (items) {

            fetch(`https://dummyjson.com/products/search?q=${items}`)
                .then(res => res.json())
                .then((data) => {
                    setData(data);
                });

        }
        else {

            fetch('https://dummyjson.com/products/search')
                .then(res => res.json())
                .then((data) => {
                    setData(data);
                });
        }

    }, [find])
    console.log(data)

    function AddToCart(Object) {

        console.log("Object=>", Object)

        const payload = {
            id: Object?.id,
            title: Object?.title,
            thumbnail: Object?.thumbnail,
            price: Object?.price,
            quantity: 1

        }

        Dispatch(addToCart(payload));


    }


    return (
        <>
            <Form className="d-flex ms-auto" style={{ maxWidth: '250px' }}>
                <FormControl
                    type="search"
                    placeholder="🔍 Search products..."
                    className="me-2 rounded-pill shadow-sm border-0"
                    style={{
                        backgroundColor: '#f8f9fa',
                        fontSize: '0.9rem',
                        paddingLeft: '1rem',
                    }}
                    size="sm"
                    onChange={(e) => setSearchparams({ q: e.target.value })}
                />
                {/* <Button
                    variant="dark"
                    size="sm"
                    className="rounded-pill px-3"
                    style={{
                        background: 'linear-gradient(to right, #6a11cb, #2575fc)',
                        border: 'none',
                        fontWeight: '500',
                    }}
                    onClick={(e) => setSearchparams({ q: e.target.value })}                >
                    Go
                </Button> */}
            </Form>


            <Container className="mt-4">
                <Row className="g-4">

                    {/* Condition of loader to show isLoading ? loader :  */}

                    {data?.products?.map((obj, index) => (
                        <Col key={index} onClick={() => Navigate(`/products/${obj?.id}`)} md={4}>
                            <Card style={{ height: '100%' }}>
                                <Card.Img variant="top" src={obj?.thumbnail} />
                                <Card.Body>
                                    <Card.Title>{obj?.title}</Card.Title>
                                    <Card.Text>{obj?.description}</Card.Text>

                                    <button onClick={(e) => {

                                        e.stopPropagation();
                                        AddToCart(obj)
                                    }}>ADD CART</button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            Dispatch(removeFromCart(obj?.id));
                                        }}
                                    >
                                        REMOVE
                                    </button>
                                  
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container >
        </>
    )
}
export default Productpage;