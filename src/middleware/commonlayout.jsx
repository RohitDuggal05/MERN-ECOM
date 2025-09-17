import { Navbar } from "react-bootstrap";

const CommonLayout=(props)=>{
return(
    <>
    <Navbar/>
    <>{props.children}</>
    
    </>
)
}
export default CommonLayout;