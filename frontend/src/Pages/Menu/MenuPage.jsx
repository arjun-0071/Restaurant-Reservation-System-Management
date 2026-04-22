import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const { data } = await axios.get(`${apiBaseUrl}/api/v1/menu`, {
          withCredentials: true,
        });
        setMenuItems(data?.menuItems || []);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to load menu.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [apiBaseUrl]);

  return (
    <>
      <section className="heroSection menuPageHero">
        <Navbar />
      </section>
      <section className="menu menuPage" id="menu">
        <div className="container">
          <div className="heading_section">
            <h1 className="heading">OUR MENU</h1>
            <p>
              Explore our curated dishes prepared with fresh ingredients and
              modern flavors.
            </p>
          </div>

          {loading ? (
            <p className="menuStatus">Loading menu...</p>
          ) : menuItems.length === 0 ? (
            <p className="menuStatus">No menu items available right now.</p>
          ) : (
            <div className="dishes_container">
              {menuItems.map((item) => (
                <div className="card" key={item._id}>
                  <img src={item.imageUrl} alt={item.title} />
                  <h3>{item.title}</h3>
                  <p className="menuDescription">{item.description}</p>
                  <div className="menuCardFooter">
                    <button>{item.category}</button>
                    <p className="menuPrice">${Number(item.price).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default MenuPage;
