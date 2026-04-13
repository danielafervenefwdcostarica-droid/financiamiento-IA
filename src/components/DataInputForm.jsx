import React, { useState } from 'react';
import './DataInputForm.css';

const DataInputForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    activosCorrientes: 100000,
    pasivosCorrientes: 50000,
    inventarios: 20000,
    ingresos: 500000,
    gastos: 350000,
    cuentasPorCobrar: 80000,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const fields = [
    { name: 'ingresos', label: 'Ingresos Totales', icon: '📈' },
    { name: 'gastos', label: 'Gastos Operacionales', icon: '📉' },
    { name: 'activosCorrientes', label: 'Activos Corrientes', icon: '💰' },
    { name: 'pasivosCorrientes', label: 'Pasivos Corrientes', icon: '💳' },
    { name: 'inventarios', label: 'Inventarios', icon: '📦' },
    { name: 'cuentasPorCobrar', label: 'Cuentas por Cobrar', icon: '📋' },
  ];

  return (
    <form onSubmit={handleSubmit} className="data-input-form">
      <h2>Ingresa Datos Financieros</h2>
      
      <div className="form-grid">
        {fields.map(field => (
          <div key={field.name} className="form-group">
            <label htmlFor={field.name}>
              <span className="icon">{field.icon}</span>
              {field.label}
            </label>
            <input
              type="number"
              id={field.name}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
        ))}
      </div>

      <button type="submit" className="submit-btn">
        🚀 Analizar Datos
      </button>
    </form>
  );
};

export default DataInputForm;
