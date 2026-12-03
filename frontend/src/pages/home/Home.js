import './Home.css';
import HomepageBanner from '../../components/common/banners/HomepageBanner';
import HomepageBlockColor from '../../components/common/banners/HomepageBlockColor';
import HomepageButtons from '../../components/common/banners/HomepageButtonImage';
import { useState } from 'react';

export default function Home() {
    const [isLoaded, setIsLoaded] = useState({
        banner: false,
        blockColor: false,
        buttons: false
    });

    const markLoaded = (component) => () => {
        setIsLoaded((previous) => ({ ...previous, [component]: true }));
    };

    const allLoaded = Object.values(isLoaded).every(Boolean);
    
    return (
        <div className="page-border" style={{ visibility: allLoaded ? "visible" : "hidden" }}>
            <div>
                <HomepageBanner onLoadingChange={markLoaded("banner")} />
                <div className="button-block">
                    <HomepageBlockColor onLoadingChange={markLoaded("blockColor")} />
                    <HomepageButtons onLoadingChange={markLoaded("buttons")} />
                </div>
            </div>
        </div>
    );
}