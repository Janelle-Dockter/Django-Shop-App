import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BANNERS_URL } from '../../../config';
import './HomepageButtonImage.css';

export default function HomepageButtons({ onLoadingChange }) {
  const [buttons, setButtons] = useState([]);
  const fetchUrl = `${API_BANNERS_URL}/homepage-buttons/`;

  useEffect(() => {
    let cancelled = false;

    async function fetchButtons() {
      onLoadingChange?.(true);

      try {
        const response = await axios.get(fetchUrl);
        if (!cancelled) {
          setButtons(response.data);
        }
      } 
      catch (error) {
        console.error('Error fetching homepage buttons:', error);
      } 
      finally {
        if (!cancelled) onLoadingChange?.(false);
      }
    }

    fetchButtons();

    return () => {
      cancelled = true;
    };
  }, [fetchUrl, onLoadingChange]);

  return (
    <div className="homepage-buttons">
        {buttons.map((button) => (
            <a href={button.navigation_path} key={button.id} className="homepage-button">
                <div className="circle-button">
                    <img src={button.image} alt={button.title} />
                </div>
                <div className="button-text">
                    {button.title}
                </div>
            </a>
        ))}
    </div>
  );
}