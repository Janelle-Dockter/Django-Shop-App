import './Home.css';
import image from "../../assets/images/two_artichokes.png";

export default function Home() {
    return (
        <div class="pricing-header px-1 py-1 pt-md-2 pb-md-2 mx-auto text-center">
            <div class="logo-container">
                <img src={image} class="transparent-image" alt="transparent artichokes as background"/>
                <div class="overlay-text-1">ARTichoke</div>
                <div class="overlay-text-2">Crafts</div>
            </div>
            <p class="lead">Let's make your gift ideas a reality or work together to design something great!</p>
            <div>
                <span class="btn-container">
                <a href="#" class="circle-btn"></a>
                <a href="#" class="btn-text-2">Customer Reviews</a>
                </span>
                <span class="btn-container">
                <a href="#" class="circle-btn"></a>
                <a href="#" class="btn-text-2">Product Catalog</a>
                </span>
                <span class="btn-container">
                <a href="#" class="circle-btn"></a>
                <a href="#" class="btn-text-3">Design Your Own</a>
                </span>
                <span class="btn-container">
                <a href="https://www.etsy.com/shop/ARTichokeCrafts" target="_blank" class="circle-btn"></a>
                <a href="https://www.etsy.com/shop/ARTichokeCrafts" target="_blank" class="btn-text-1">Etsy</a>
                </span>
            </div>
        </div>
    );
}