import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import SubscriptionContainer from '../components/SubscriptionContainer';
import AppContext from '../context/AppContext';

describe('Pruebas de Componente - SubscriptionContainer', () => {
  
  const mockContextValue = {
    subscriptions: [{ id: 1, plan: 'Plan Green', estado: 'ACTIVA' }],
    loading: false,
    error: null,
    loadSubscriptions: jest.fn()
  };

  it('Debería renderizar el contenedor inyectando el contexto de la aplicación', () => {
    const { container } = render(
      <AppContext.Provider value={mockContextValue}>
        <SubscriptionContainer />
      </AppContext.Provider>
    );
    
    expect(container).toBeInTheDocument();
  });
});