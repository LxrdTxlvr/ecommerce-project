import axios from 'axios';

const API_URL = 'http://localhost/ecommerce-project/backend/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Servicios de Categorías
export const categoriaService = {
  getAll: async () => {
    const response = await api.get('/categorias.php');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/categorias.php?id=${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/categorias.php', data);
    return response.data;
  },

  update: async (data) => {
    const response = await api.put('/categorias.php', data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/categorias.php?id=${id}`);
    return response.data;
  }
};

// Servicios de Productos
export const productoService = {
  getAll: async (categoriaId = null, search = null) => {
    let url = '/productos.php?';
    if (categoriaId) url += `categoria_id=${categoriaId}&`;
    if (search) url += `search=${search}`;

    const response = await api.get(url);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/productos.php?id=${id}`);
    return response.data;
  },

  create: async (formData) => {
    const response = await axios.post(
      `${API_URL}/productos.php`,
      formData,
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    return response.data;
  },

  update: async (id, data) => {
    // Si es FormData, usamos POST con _method=PUT para que PHP maneje la imagen
    if (data instanceof FormData) {
      data.append('_method', 'PUT');
      data.append('id', id);
      const response = await axios.post(
        `${API_URL}/productos.php`,
        data,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      return response.data;
    } else {
      // Si es JSON normal
      const response = await api.put('/productos.php', { ...data, id });
      return response.data;
    }
  },

  delete: async (id) => {
    const response = await api.delete(`/productos.php?id=${id}`);
    return response.data;
  }
};

// Servicios de Órdenes
export const ordenService = {
  getAll: async () => {
    const response = await api.get('/ordenes.php');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/ordenes.php?id=${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/ordenes.php', data);
    return response.data;
  },

  updateStatus: async (id, estado) => {
    const response = await api.put('/ordenes.php', { id, estado });
    return response.data;
  }
};

export default api;
