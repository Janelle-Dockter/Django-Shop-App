import './Home.css';
import image from "../../assets/images/two_artichokes.png";
import HomepageBanner from '../../components/common/banners/HomepageBanner';
import { useState } from 'react';

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);
    
    return (
        <div className ="page-border" style={{ visibility: isLoading ? "hidden" : "visible" }}>
            <div class="page-container">
                <HomepageBanner onLoadingChange={setIsLoading} />
                <div class="">
                    
                </div>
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
        </div>
    );
}