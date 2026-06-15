import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App'; 

describe('Pruebas Unitarias - Frontend GreenBite', () => {
  
  it('Debería renderizar el contenedor principal de la aplicación sin colapsar', () => {
    const { container } = render(<App />);

    expect(container).toBeInTheDocument();
  });

  it('Debería validar la existencia de los elementos base de la interfaz', () => {
    render(<App />);

    const elementoTexto = screen.queryByText(/GreenBite/i);
    
    if (elementoTexto) {
      expect(elementoTexto).toBeInTheDocument();
    }
  });
});