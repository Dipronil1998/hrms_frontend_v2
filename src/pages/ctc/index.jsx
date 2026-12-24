import React,{useState} from "react";
function CTC() {
   const [formData, setFormData] = useState({
    ctc: '',
    wage_limit: '',
    employeer_epf: '',
    employee_epf: '',
    persentage: '',
    epf_contribution: '',
    esic_contribution: ''
  });

  // State to store calculated results
  const [calculatedCtc, setCalculatedCtc] = useState(null);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Calculate CTC Percentage
  const calculateCtcPercentage = () => {
    const ctc = parseFloat(formData.ctc);
    const percentage = parseFloat(formData.persentage);

    if (!isNaN(ctc) && !isNaN(percentage)) {
      const calculatedAmount = (ctc * percentage) / 100;
      setCalculatedCtc({
        originalCtc: ctc,
        percentage: percentage,
        calculatedAmount: calculatedAmount.toFixed(2)
      });
    } else {
      alert('Please enter valid CTC and Percentage values');
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      ctc: '',
      wage_limit: '',
      employeer_epf: '',
      employee_epf: '',
      persentage: '',
      epf_contribution: '',
      esic_contribution: ''
    });
    setCalculatedCtc(null);
  };
  const calculateTotalAmount = () => {
    const basicAmount = parseFloat(calculatedCtc?.calculatedAmount || 0);
    const hraAmount = calculatedCtc && formData.hra_percentage
      ? ((calculatedCtc.originalCtc * formData.hra_percentage) / 100)
      : 0;
    const medicalAmount = calculatedCtc && formData.medical_percentage
      ? ((calculatedCtc.originalCtc * formData.medical_percentage) / 100)
      : 0;
  
    return (basicAmount + hraAmount + medicalAmount).toFixed(2);
  };
  const calculateTotalPfWages = () => {
    const basicPfWage = formData.epf_contribution === 'yes' && calculatedCtc 
      ? parseFloat(calculatedCtc.calculatedAmount || 0)
      : 0;
    const hraPfWage = formData.hra_epf === 'yes' && calculatedCtc && formData.hra_percentage
      ? ((calculatedCtc.originalCtc * formData.hra_percentage) / 100)
      : 0;
    const medicalPfWage = formData.medical_epf === 'yes' && calculatedCtc && formData.medical_percentage
      ? ((calculatedCtc.originalCtc * formData.medical_percentage) / 100)
      : 0;
  
    return (basicPfWage + hraPfWage + medicalPfWage).toFixed(2);
  };

  const calculateTotalEsicWages = () => {
    const basicEsicWage = formData.esic_contribution === 'yes' && calculatedCtc 
      ? parseFloat(calculatedCtc.calculatedAmount || 0)
      : 0;
    const hraEsicWage = formData.hra_esic === 'yes' && calculatedCtc && formData.hra_percentage
      ? ((calculatedCtc.originalCtc * formData.hra_percentage) / 100)
      : 0;
    const medicalEsicWage = formData.medical_esic === 'yes' && calculatedCtc && formData.medical_percentage
      ? ((calculatedCtc.originalCtc * formData.medical_percentage) / 100)
      : 0;
  
    return (basicEsicWage + hraEsicWage + medicalEsicWage).toFixed(2);
  };
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '20px' 
    }}>
      <h2 style={{ marginBottom: '20px' }}>
        Cost To Company Calculation
      </h2>
      <div style={{ marginBottom: '20px' }}>
        <h3>Leave Information</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '15px' 
        }}>
          <div>
            <label 
              htmlFor="ctc" 
              style={{ display: 'block', marginBottom: '5px' }}
            >
              CTC
            </label>
            <input
              id="ctc"
              name="ctc"
              type="number"
              placeholder="Type Here..."
              style={{ width: '100%', padding: '8px' }}
              value={formData.ctc}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label 
              htmlFor="wage_limit" 
              style={{ display: 'block', marginBottom: '5px' }}
            >
              Wage Limit
            </label>
            <input
              id="wage_limit"
              name="wage_limit"
              type="text"
              placeholder="Type Here..."
              style={{ width: '100%', padding: '8px' }}
              value={formData.wage_limit}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label 
              htmlFor="employeer_epf" 
              style={{ display: 'block', marginBottom: '5px' }}
            >
              EMPLOYEER EPF (%)
            </label>
            <input
              id="employeer_epf"
              name="employeer_epf"
              type="number"
              placeholder="Type Here..."
              style={{ width: '100%', padding: '8px' }}
              value={formData.employeer_epf}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label 
              htmlFor="employee_epf" 
              style={{ display: 'block', marginBottom: '5px' }}
            >
              EMPLOYEE EPF (%)
            </label>
            <input
              id="employee_epf"
              name="employee_epf"
              type="number"
              placeholder="Type Here..."
              style={{ width: '100%', padding: '8px' }}
              value={formData.employee_epf}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </div>

      <hr style={{ margin: '20px 0' }} />

      <table style={{ 
        width: '100%', 
        borderCollapse: 'collapse', 
        marginBottom: '20px' 
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>EARNING</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>EPF</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ESIC</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>PERCENTAGE</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>AMOUNT</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>PF WAGES</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ESIC WAGES</th>
          </tr>
        </thead>
        <tbody>
  <tr>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>Basic</td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="epf_contribution"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.epf_contribution}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="esic_contribution"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.esic_contribution}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="persentage"
        type="number"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.persentage}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {calculatedCtc ? calculatedCtc.calculatedAmount : 'Calculate CTC Percentage'}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {formData.epf_contribution === 'yes' && calculatedCtc 
        ? calculatedCtc.calculatedAmount 
        : 0}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {formData.esic_contribution === 'yes' && calculatedCtc 
        ? calculatedCtc.calculatedAmount 
        : 0}
    </td>
  </tr>
  <tr>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>HRA</td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="hra_epf"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.hra_epf}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="hra_esic"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.hra_esic}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="hra_percentage"
        type="number"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.hra_percentage}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {calculatedCtc && formData.hra_percentage 
        ? ((calculatedCtc.calculatedAmount  * formData.hra_percentage) / 100).toFixed(2)
        : 'Enter Percentage'}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {formData.hra_epf === 'yes' && calculatedCtc && formData.hra_percentage 
        ? ((calculatedCtc.calculatedAmount  * formData.hra_percentage) / 100).toFixed(2) 
        : 0}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {formData.hra_esic === 'yes' && calculatedCtc && formData.hra_percentage 
        ? ((calculatedCtc.calculatedAmount  * formData.hra_percentage) / 100).toFixed(2) 
        : 0}
    </td>
  </tr>
  <tr>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>MEDICALE</td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="medical_epf"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.medical_epf}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="medical_esic"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.medical_esic}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="medical_percentage"
        type="number"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.medical_percentage}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {calculatedCtc && formData.medical_percentage 
        ? ((calculatedCtc.originalCtc * formData.medical_percentage) / 100).toFixed(2)
        : 'Enter Percentage'}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {formData.medical_epf === 'yes' && calculatedCtc && formData.medical_percentage 
        ? ((calculatedCtc.originalCtc * formData.medical_percentage) / 100).toFixed(2) 
        : 0}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      {formData.medical_esic === 'yes' && calculatedCtc && formData.medical_percentage 
        ? ((calculatedCtc.originalCtc * formData.medical_percentage) / 100).toFixed(2) 
        : 0}
    </td>
  </tr>
  <tr>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>salary total</td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
    {calculateTotalAmount()}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
    {calculateTotalPfWages()}
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
    {calculateTotalEsicWages()}
    </td>
  </tr>   
  <tr>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>PERFORMANCE</td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="others_epf"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.others_epf}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      <input
        name="others_esic"
        type="text"
        placeholder="Type Here..."
        style={{ width: '100%', padding: '8px' }}
        value={formData.others_esic}
        onChange={handleInputChange}
      />
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      Fixed
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      
    </td>
    <td style={{ border: '1px solid #ddd', padding: '8px' }}>
      
    </td>
  </tr>  
</tbody>


      </table>

      {calculatedCtc && (
        <div style={{ 
          backgroundColor: '#f4f4f4', 
          padding: '15px', 
          borderRadius: '5px', 
          marginBottom: '20px' 
        }}>
          <h4>Calculation Details:</h4>
          <p>Original CTC: {calculatedCtc.originalCtc}</p>
          <p>GROSS : </p>
          <p>Calculated Amount: {calculatedCtc.calculatedAmount}</p>
        </div>
      )}

      <div style={{ 
        display: 'flex', 
        justifyContent: 'flex-end', 
        gap: '10px' 
      }}>
        <button 
          onClick={resetForm}
          style={{ 
            padding: '10px 15px', 
            border: '1px solid #ccc', 
            backgroundColor: 'white' 
          }}
        >
          Cancel
        </button>
        <button 
          onClick={calculateCtcPercentage}
          style={{ 
            padding: '10px 15px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none' 
          }}
        >
          Calculate
        </button>
      </div>
    </div>
  );
};



export default CTC;
