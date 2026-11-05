import { useEffect, useState } from 'react';
import axios from 'axios';

function HomepageBanner() {
    const [banner, setBanner] = useState(null);

    useEffect(() => {
        const fetchBanner = async () => {
            try {
                const response = await axios.get(
                    'http://127.0.0.1:8000//api/banners/homepage-banner/current/'
                );

                setBanner(response.data);
            } catch (error) {
                console.error('Error fetching banner:', error);
            }
        };

        fetchBanner();
    }, []);

    if (!banner) return null;

    return (
        <img
            src={banner.image}
            alt={banner.title}
            style={{ width: '100%', objectFit: 'cover' }}
        />
    );
}

export default HomepageBanner;