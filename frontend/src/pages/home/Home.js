import './Home.css';
import image from "../../assets/images/two_artichokes.png";
import HomepageBanner from '../../components/common/banners/HomepageBanner';
import HomepageBlockColor from '../../components/common/banners/HomepageBlockColor';
import { useState } from 'react';

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);
    
    return (
        <div className ="page-border" style={{ visibility: isLoading ? "hidden" : "visible" }}>
            <div>
                <HomepageBanner onLoadingChange={setIsLoading} />
                <div class="button-block">
                    <HomepageBlockColor onLoadingChange={setIsLoading} />
                    <span class="overlay-button">
                        <a href="#" class="circle-button">Drinkware</a>
                    </span>
                </div>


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