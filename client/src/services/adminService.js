import api from "./api";

const adminService = {
  // Dashboard stats
  getDashboardStats: async () => {
    const response = await api.get("/admin/stats");
    return response.data;
  },

  // All appointments (admin)
  getAllAppointments: async () => {
    const response = await api.get("/admin/appointments");
    return response.data;
  },

  // All customers
  getAllCustomers: async () => {
    const response = await api.get("/admin/customers");
    return response.data;
  },

  // Service management
  createService: async (serviceData) => {
    const response = await api.post("/services", serviceData);
    return response.data;
  },

  updateService: async (id, serviceData) => {
    const response = await api.put(`/services/${id}`, serviceData);
    return response.data;
  },

  deleteService: async (id) => {
    const response = await api.delete(`/services/${id}`);
    return response.data;
  },

  // Barber management
  createBarber: async (barberData) => {
    const response = await api.post("/barbers", barberData);
    return response.data;
  },

  updateBarber: async (id, barberData) => {
    const response = await api.put(`/barbers/${id}`, barberData);
    return response.data;
  },

  deleteBarber: async (id) => {
    const response = await api.delete(`/barbers/${id}`);
    return response.data;
  },
};

export default adminService;
