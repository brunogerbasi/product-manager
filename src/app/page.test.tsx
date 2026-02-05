import React from 'react'
import { render } from '@testing-library/react'
import Home from './page'
import * as productsModule from './data/products'

jest.mock('./data/products', () => ({
  fetchProducts: jest.fn(),
}))

const mockProducts = [
  {
    id: '1',
    name: 'Produto Teste',
    category: 'Categoria A',
    price: 100,
  },
]

describe('Home page', () => {
  it('should match snapshot', async () => {
    jest
      .spyOn(productsModule, 'fetchProducts')
      .mockResolvedValueOnce(mockProducts as any)

    const Component = await Home()
    const { container } = render(Component)

    expect(container).toMatchSnapshot()
  })
})
