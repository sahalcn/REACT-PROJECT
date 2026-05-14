
import {Link} from "react-router-dom"
function Navbar() {
  return (
    <div style={{background:"black",padding:"10px"}}>
<Link to="/">Home</Link>
<Link to="/"about>AboutUs</Link>
<Link to="/"contactus>ContactUs</Link>

</div>
  )
}

export default Navbar