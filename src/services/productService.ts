import api from './api';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string | number;
  stock: number;
  image: string[];
  active: boolean;
  category: string;
}

type ProductRecord =
  | Product
  | {
      props: Product;
    };

interface ProductsResponse {
  success: boolean;
  data:
    | ProductRecord[]
    | {
        data: ProductRecord[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
}

export const productService = {
  findAll: async (): Promise<Product[]> => {
    const response = await api.get<ProductsResponse>('/products');

    const result = response.data.data;

    const records = Array.isArray(result) ? result : result.data;

    const products = records.map((item) =>
      'props' in item ? item.props : item,
    );

    return products;
  },
};
