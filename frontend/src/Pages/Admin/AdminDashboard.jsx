import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getAdminToken } from "../../utils/adminAuth";

const initialMenuForm = {
  title: "",
  description: "",
  price: "",
  category: "",
  imageUrl: "",
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("reservations");
  const [reservations, setReservations] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [menuForm, setMenuForm] = useState(initialMenuForm);
  const [editingMenuId, setEditingMenuId] = useState(null);
  const [adminToken] = useState(getAdminToken());
  const [loadingReservations, setLoadingReservations] = useState(false);
  const [loadingMenu, setLoadingMenu] = useState(false);
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
  const navigate = useNavigate();

  const adminHeaders = {
    Authorization: `Bearer ${adminToken}`,
    "Content-Type": "application/json",
  };

  const fetchReservations = async () => {
    setLoadingReservations(true);
    try {
      const { data } = await axios.get(`${apiBaseUrl}/api/v1/reservation/admin/all`, {
        headers: adminHeaders,
        withCredentials: true,
      });
      setReservations(data?.reservations || []);
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to fetch reservations."
      );
    } finally {
      setLoadingReservations(false);
    }
  };

  const fetchMenuItems = async () => {
    setLoadingMenu(true);
    try {
      const { data } = await axios.get(`${apiBaseUrl}/api/v1/menu`, {
        withCredentials: true,
      });
      setMenuItems(data?.menuItems || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to fetch menu.");
    } finally {
      setLoadingMenu(false);
    }
  };

  useEffect(() => {
    fetchReservations();
    fetchMenuItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logoutAdmin = () => {
    localStorage.removeItem("adminToken");
    toast.success("Logged out.");
    navigate("/admin/login");
  };

  const updateReservationStatus = async (id, status) => {
    try {
      const { data } = await axios.put(
        `${apiBaseUrl}/api/v1/reservation/admin/${id}/status`,
        { status },
        {
          headers: adminHeaders,
          withCredentials: true,
        }
      );
      toast.success(data?.message || "Reservation updated.");
      fetchReservations();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update reservation status."
      );
    }
  };

  const deleteReservation = async (id) => {
    try {
      const { data } = await axios.delete(
        `${apiBaseUrl}/api/v1/reservation/admin/${id}`,
        {
          headers: adminHeaders,
          withCredentials: true,
        }
      );
      toast.success(data?.message || "Reservation deleted.");
      setReservations((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete reservation.");
    }
  };

  const handleMenuFormChange = (event) => {
    const { name, value } = event.target;
    setMenuForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetMenuForm = () => {
    setMenuForm(initialMenuForm);
    setEditingMenuId(null);
  };

  const submitMenuForm = async (event) => {
    event.preventDefault();
    const payload = {
      ...menuForm,
      price: Number(menuForm.price),
    };

    try {
      if (editingMenuId) {
        const { data } = await axios.put(
          `${apiBaseUrl}/api/v1/menu/${editingMenuId}`,
          payload,
          {
            headers: adminHeaders,
            withCredentials: true,
          }
        );
        toast.success(data?.message || "Menu item updated.");
      } else {
        const { data } = await axios.post(`${apiBaseUrl}/api/v1/menu`, payload, {
          headers: adminHeaders,
          withCredentials: true,
        });
        toast.success(data?.message || "Menu item created.");
      }
      resetMenuForm();
      fetchMenuItems();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save menu item.");
    }
  };

  const startEditMenuItem = (item) => {
    setActiveTab("menu");
    setEditingMenuId(item._id);
    setMenuForm({
      title: item.title || "",
      description: item.description || "",
      price: item.price || "",
      category: item.category || "",
      imageUrl: item.imageUrl || "",
    });
  };

  const deleteMenuItem = async (id) => {
    try {
      const { data } = await axios.delete(`${apiBaseUrl}/api/v1/menu/${id}`, {
        headers: adminHeaders,
        withCredentials: true,
      });
      toast.success(data?.message || "Menu item deleted.");
      setMenuItems((prev) => prev.filter((item) => item._id !== id));
      if (editingMenuId === id) {
        resetMenuForm();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete menu item.");
    }
  };

  return (
    <>
      <section className="heroSection adminHero">
        <Navbar />
      </section>

      <section className="adminDashboard">
        <div className="adminContainer">
          <div className="adminHeader">
            <h1 className="heading">ADMIN DASHBOARD</h1>
            <p>Manage reservations and menu items from one place.</p>
            <button className="logoutBtn" onClick={logoutAdmin}>
              Logout
            </button>
          </div>

          <div className="adminTabs">
            <button
              className={activeTab === "reservations" ? "activeTab" : ""}
              onClick={() => setActiveTab("reservations")}
            >
              Reservations
            </button>
            <button
              className={activeTab === "menu" ? "activeTab" : ""}
              onClick={() => setActiveTab("menu")}
            >
              Menu Management
            </button>
          </div>

          {activeTab === "reservations" ? (
            <div className="tableWrapper">
              {loadingReservations ? (
                <p>Loading reservations...</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Guest</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.length === 0 ? (
                      <tr>
                        <td colSpan="7">No reservations found.</td>
                      </tr>
                    ) : (
                      reservations.map((reservation) => (
                        <tr key={reservation._id}>
                          <td>{reservation.firstName} {reservation.lastName}</td>
                          <td>{reservation.date}</td>
                          <td>{reservation.time}</td>
                          <td>{reservation.email}</td>
                          <td>{reservation.phone}</td>
                          <td>
                            <span
                              className={`statusBadge ${reservation.status?.toLowerCase()}`}
                            >
                              {reservation.status}
                            </span>
                          </td>
                          <td className="actionButtons">
                            <button
                              onClick={() =>
                                updateReservationStatus(reservation._id, "Confirmed")
                              }
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() =>
                                updateReservationStatus(reservation._id, "Cancelled")
                              }
                            >
                              Cancel
                            </button>
                            <button
                              className="dangerBtn"
                              onClick={() => deleteReservation(reservation._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div className="menuManagement">
              <form className="menuForm" onSubmit={submitMenuForm}>
                <h3>{editingMenuId ? "Edit Menu Item" : "Add New Menu Item"}</h3>
                <input
                  type="text"
                  name="title"
                  placeholder="Title"
                  value={menuForm.title}
                  onChange={handleMenuFormChange}
                  required
                />
                <textarea
                  name="description"
                  placeholder="Description"
                  value={menuForm.description}
                  onChange={handleMenuFormChange}
                  required
                />
                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={menuForm.price}
                  onChange={handleMenuFormChange}
                  min="0"
                  step="0.01"
                  required
                />
                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={menuForm.category}
                  onChange={handleMenuFormChange}
                  required
                />
                <input
                  type="url"
                  name="imageUrl"
                  placeholder="Image URL"
                  value={menuForm.imageUrl}
                  onChange={handleMenuFormChange}
                  required
                />
                <div className="menuFormButtons">
                  <button type="submit">
                    {editingMenuId ? "Update Item" : "Add Item"}
                  </button>
                  {editingMenuId ? (
                    <button type="button" onClick={resetMenuForm}>
                      Cancel Edit
                    </button>
                  ) : null}
                </div>
              </form>

              <div className="menuList">
                {loadingMenu ? (
                  <p>Loading menu...</p>
                ) : menuItems.length === 0 ? (
                  <p>No menu items found.</p>
                ) : (
                  menuItems.map((item) => (
                    <div className="menuListCard" key={item._id}>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.category}</p>
                        <p>${Number(item.price).toFixed(2)}</p>
                      </div>
                      <div className="actionButtons">
                        <button onClick={() => startEditMenuItem(item)}>Edit</button>
                        <button
                          className="dangerBtn"
                          onClick={() => deleteMenuItem(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AdminDashboard;
