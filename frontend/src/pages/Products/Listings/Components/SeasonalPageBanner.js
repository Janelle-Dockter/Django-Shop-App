import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BANNERS_URL } from '../../../../config';

function SeasonalPageBanner({ onLoadingChange }) {
    const fetchUrl = `${API_BANNERS_URL}/seasonal-page/`;
    const [banner, setBanner] = useState(null);

    useEffect(() => {
        async function fetchBanner() {
            onLoadingChange?.(false);
            try {
                const response = await axios.get(fetchUrl);

                setBanner(response.data);
            } 
            catch (error) {
                console.error('Error fetching banner:', error);
            } 
            finally {
                onLoadingChange?.(true);
            }
        }

        fetchBanner();
    }, [onLoadingChange]);

    return !banner ? null : (
        <img
            src={banner.image}
            alt={banner.title}
            style={{ width: '100%', objectFit: 'cover' }}
        />
    );
}

export default SeasonalPageBanner;