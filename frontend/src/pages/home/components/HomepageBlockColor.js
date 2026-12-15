import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ENDPOINTS } from '../../../config';

function HomepageBlockColor({ onLoadingChange }) {
    const fetchUrl = `${API_ENDPOINTS.homepage_banners}/color/`;
    const [blockColor, setBanner] = useState(null);

    useEffect(() => {
        async function fetchColor() {
            onLoadingChange?.(false);
            try {
                const response = await axios.get(fetchUrl);

                setBanner(response.data);
            } 
            catch (error) {
                console.error('Error fetching homepage color:', error);
            } 
            finally {
                onLoadingChange?.(true);
            }
        }

        fetchColor();
    }, [onLoadingChange]);

    if (!blockColor) return null;

    const style = {
        height: "100px",
        backgroundColor: blockColor.color,
        margin: 0,
    };

    return (
        <div  style={style}/>
    );
}

export default HomepageBlockColor;