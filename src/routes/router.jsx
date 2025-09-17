import { Route, Routes } from "react-router";
import Home from "../components/home";
import Productpage from "../components/productspage";
import AboutUs from "../components/about";
import ContactUs from "../components/contact";
import Error from "../components/404";
import NavbarComponent from "../components/navbar";
import LoginPage from "../components/login";
import Publicmiddleware from "../middleware/publicmiddlewrae";
import SingleProduct from "../ecomponents/singleproduct";
import Cart from "../components/cart";
import CommonLayout from "../middleware/commonlayout";
import Privatemiddleware from "../middleware/privatemiddleware";

const Final = () => {

    const WrapperPrivateRoutes = (Comp) => {
        return <>

            <Privatemiddleware>
                <CommonLayout>
                    <Comp />
                </CommonLayout>
            </Privatemiddleware>

        </>
    }

    return (
        <>
            <NavbarComponent />
            <Routes>
                <Route path="/home" element={
                    <Privatemiddleware>
                        <Home />
                    </Privatemiddleware>
                }></Route>
                <Route path="/login" element={
                    <Publicmiddleware>
                        <LoginPage />
                    </Publicmiddleware>
                }></Route>
                <Route path="/products" element={
                    <Privatemiddleware>
                        <Productpage />
                    </Privatemiddleware>}></Route>
                <Route path="/about" element={
                    <Privatemiddleware>
                        <AboutUs />
                    </Privatemiddleware>
                }></Route>
                <Route path="/contact" element={
                    <Privatemiddleware>
                        <ContactUs />
                    </Privatemiddleware>
                }></Route>
                <Route path="*" element={<>404 NOT FOUND</>}></Route>

                <Route path="/products">
                    <Route index element={WrapperPrivateRoutes(Productpage)}></Route>
                    <Route path=":productsId" element={<SingleProduct />}></Route>
                </Route>

                <Route path="/cart" element={<Cart />}></Route>

            </Routes>


        </>
    )
}
export default Final;
