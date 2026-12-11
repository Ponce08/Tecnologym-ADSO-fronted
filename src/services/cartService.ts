import api from './api';

export const cartService = {
  addItem: async (productId: string, quantity: number = 1) => {
    const response = await api.post('/cart/items', {
      productId,
      quantity,
    });

    return response.data;
  },

  getMyCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  updateItem: async (id: string, quantity: number) => {
    const response = await api.patch(`/cart/items/${id}`, {
      quantity,
    });

    return response.data;
  },

  removeItem: async (id: string) => {
    const response = await api.delete(`/cart/items/${id}`);
    return response.data;
  },

  clear: async () => {
    const response = await api.delete('/cart/clear');
    return response.data;
  },
};
