import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";
import { API_BANNERS_URL } from '../../../config';
import './HomepageButtonImage.css';

export default function HomepageButtons({ onLoadingChange }) {
  const [buttons, setButtons] = useState([]);
  const fetchUrl = `${API_BANNERS_URL}/homepage-buttons/`;

  useEffect(() => {
    let cancelled = false;

    async function fetchButtons() {
      onLoadingChange?.(false);

      try {
        const response = await axios.get(fetchUrl);
        if (!cancelled)
          setButtons(response.data)
      } 
      catch (error) {
        console.error('Error fetching homepage buttons:', error);
      } 
      finally {
        if (!cancelled) 
          onLoadingChange?.(true);
      }
    }

    fetchButtons();

    return () => {
      cancelled = true;
    };
  }, [fetchUrl, onLoadingChange]);

  const orderedButtons = [...buttons].sort((a, b) => {
    const aHasNavigationPath = Boolean(a.navigation_path);
    const bHasNavigationPath = Boolean(b.navigation_path);

    return Number(bHasNavigationPath) - Number(aHasNavigationPath);
  });

  return (
    <div className="homepage-buttons">
        {orderedButtons.map((button) => {
          const nav_path = (button.category_link != null) ? 
            `/listings?category=${encodeURIComponent(button.category_link)}` : 
            button.navigation_path;
          
          return (
            <Link to={nav_path} key={button.id} className="homepage-button">
              <div className="circle-button">
                  <img src={button.image} alt={button.title} />
              </div>
              <div className="button-text">
                  {button.title}
              </div>
            </Link>
          );
        })}
    </div>
  );
}