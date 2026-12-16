import { useMemo, useCallback, useState } from 'react';
import './Home.css';
import HomepageBanner from './components/HomepageBanner';
import HomepageBlockColor from './components/HomepageBlockColor';
import HomepageButtons from './components/HomepageButtonImage';

export default function Home() {
    const [isLoaded, setIsLoaded] = useState({
        banner: false,
        blockColor: false,
        buttons: false
    });

    const markLoaded = useCallback((component, loaded) => {
        setIsLoaded((previous) => ({ ...previous, [component]: loaded }));
    }, []);

    const loadingHandlers = useMemo( () => ({
        banner: (loaded) => markLoaded('banner', loaded),
        blockColor: (loaded) => markLoaded('blockColor', loaded),
        buttons: (loaded) => markLoaded('buttons', loaded),
    }), [markLoaded]);

    const allLoaded = Object.values(isLoaded).every(Boolean);
    
    return (
        <div className="page-border" style={{ visibility: allLoaded ? "visible" : "hidden" }}>
            <div>
                <HomepageBanner onLoadingChange={loadingHandlers.banner} />
                <div className="button-block">
                    <HomepageBlockColor onLoadingChange={loadingHandlers.blockColor} />
                    <HomepageButtons onLoadingChange={loadingHandlers.buttons} />
                </div>
            </div>
        </div>
    );
}