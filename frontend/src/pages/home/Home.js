import './Home.css';
import HomepageBanner from '../../components/common/banners/HomepageBanner';
import HomepageBlockColor from '../../components/common/banners/HomepageBlockColor';
import HomepageButtons from '../../components/common/banners/HomepageButtonImage';
import { useState } from 'react';

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);
    
    return (
        <div className="page-border" style={{ visibility: isLoading ? "hidden" : "visible" }}>
            <div>
                <HomepageBanner onLoadingChange={setIsLoading} />
                <div className="button-block">
                    <HomepageBlockColor onLoadingChange={setIsLoading} />
                    <HomepageButtons onLoadingChange={setIsLoading} />
                </div>
            </div>
        </div>
    );
}