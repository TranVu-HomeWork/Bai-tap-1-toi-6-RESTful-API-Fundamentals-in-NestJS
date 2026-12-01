import { Injectable } from '@nestjs/common';

export interface HateoasLink {
  rel: 'self' | 'update' | 'delete' | 'buy';
  href: string;
  method: 'GET' | 'PATCH' | 'DELETE' | 'POST';
}

@Injectable()
export class ProductsService {
  findOne(id: number) {
    const product = {
      id,
      name: `Sản phẩm #${id}`,
      price: 250000,
      stock: 15,
    };

    const links: HateoasLink[] = [
      {
        rel: 'self',
        href: `/products/${id}`,
        method: 'GET',
      },
      {
        rel: 'update',
        href: `/products/${id}`,
        method: 'PATCH',
      },
      {
        rel: 'delete',
        href: `/products/${id}`,
        method: 'DELETE',
      },
      {
        rel: 'buy',
        href: `/products/${id}/buy`,
        method: 'POST',
      },
    ];

    return {
      data: product,
      _links: links,
    };
  }
}