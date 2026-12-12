import { useEffect, useState } from "react";
import '../styles/home.css';
import bannerImg from '../assets/banner_img.jpg';
import { useNavigate } from "react-router-dom";

// To add in later on
const locations = [];

export default function HomePage() {
  
  const navigate = useNavigate();

  return (
    <main className="homepage">
      <section className="banner-section">
        <img src={bannerImg} alt="Banner Image" className="banner-img" />
        <div className="text-overlay">
          <h1>Smart Healthy Meal</h1>
          {/* Change/Delete if not needed */}
          <p>Personalized nutrition and fresh, balanced meals tailored to your daily goals.</p>
          <button type="button" className="btn-primary banner-text" onClick={() => navigate("/menu")} >
            View Menu
          </button>
        </div>
      </section>

      <section className="section about-section" id="about-us">
        {/* <div className="about-image-placeholder">
          Replace with an <img> when your asset is ready
          <span>About Us Image</span>
        </div> */}
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            Smart Healthy Solution combines AI-powered nutrition guidance with
            chef-crafted meals so eating well fits effortlessly into your
            routine.
          </p>
          <p>
            Whether you are tracking macros, managing dietary preferences, or
            picking up a quick lunch, we make healthy choices simple.
          </p>
        </div>
      </section>

      {/* To add in the locations later on */}
      {/* <section className="section locations-section" id="collection-locations">
        <h2>Collection Locations</h2>

        <div className="map-placeholder">
          <span>Map Placeholder</span>
        </div>

        <div className="locations-grid">
          {LOCATIONS.map((loc) => {
            const isSelected = loc.id === selectedLocationId;
            return (
              <div
                key={loc.id}
                className={`location-card ${isSelected ? "selected" : ""}`}
              >
                <h3>{loc.name}</h3>
                <p>{loc.address}</p>
                <p className="location-hours">{loc.hours}</p>
                <button
                  type="button"
                  onClick={() => setSelectedLocationId(loc.id)}
                >
                  {isSelected ? "Selected" : "Select Pickup"}
                </button>
              </div>
            );
          })}
        </div>
      </section> */}
    </main>
  );
}