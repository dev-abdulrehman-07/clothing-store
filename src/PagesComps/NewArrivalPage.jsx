import Header from "../MainComps/Nav";
import NewArrivalCardComponent from "../MainComps/NewArrivalSection";
import NewArrivals from "../MainComps/NewArrival";
import Footer from "../MainComps/Footer";

function NewArrivalPage() {
    return(
        <div>
            <Header></Header>
            <div className="h-10 bg-black"></div>
            <NewArrivals></NewArrivals>
            <NewArrivalCardComponent/>
            <Footer></Footer>
        </div>
    )
    
}
export default NewArrivalPage;