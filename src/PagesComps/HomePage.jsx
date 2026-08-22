
import Header from "../MainComps/Nav";
import HeroSlider from "../MainComps/HeroSection";
import NewArrivals from "../MainComps/NewArrival";
import NewArrivalCardComponent from "../MainComps/NewArrivalSection";
import ProductionSection from "../MainComps/Production";
import Sponsor from "../MainComps/Sponsor";
import EmailSection from "../MainComps/thirdSection";
import Footer from "../MainComps/Footer";

function Home() {
    return (
        <div>
            
            <Header>
                <main className="pt-24"></main>
            </Header>
            <HeroSlider></HeroSlider>
            <NewArrivals></NewArrivals>
            <NewArrivalCardComponent></NewArrivalCardComponent>
            <ProductionSection></ProductionSection>
            <Sponsor></Sponsor>
            <EmailSection></EmailSection>
            <Footer></Footer>
        </div>
    )


}
export default Home;