import api from "./api";

const bookingService = {
  // Get all services
  getServices: async () => {
    const response = await api.get("/services");
    return response.data;
  },

  // Get single service
  getService: async (id) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  // Get all barbers
  getBarbers: async () => {
    const response = await api.get("/barbers");
    return response.data;
  },

  // Get single barber
  getBarber: async (id) => {
    const response = await api.get(`/barbers/${id}`);
    return response.data;
  },

  // Get available time slots
  getAvailableSlots: async (barberId, date) => {
    const response = await api.get(
      `/appointments/available/slots?barberId=${barberId}&date=${date}`
    );
    return response.data;
  },

  // Create appointment
  createAppointment: async (appointmentData) => {
    const response = await api.post("/appointments", appointmentData);
    return response.data;
  },

  // Get user appointments
  getMyAppointments: async () => {
    const response = await api.get("/appointments");
    return response.data;
  },

  // Get single appointment
  getAppointment: async (id) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  // Update appointment
  updateAppointment: async (id, data) => {
    const response = await api.put(`/appointments/${id}`, data);
    return response.data;
  },

  // Cancel appointment
  cancelAppointment: async (id) => {
    const response = await api.put(`/appointments/${id}`, {
      status: "cancelled",
    });
    return response.data;
  },
};

export default bookingService;
