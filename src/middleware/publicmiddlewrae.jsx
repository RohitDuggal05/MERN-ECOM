import { Navigate } from "react-router";

const Publicmiddleware=(props)=>{
    console.log("props->", props);
    if(localStorage.getItem("token")){
        return <Navigate to={"/home"}/>
    }
    return(
        <>
        {props.children}
        </>
    )
}
export default Publicmiddleware;