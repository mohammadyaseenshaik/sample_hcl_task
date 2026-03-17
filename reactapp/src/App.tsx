
import Component1 from "./components/Component1";
import Component2 from "./components/Component2";
import 'bootstrap/dist/css/bootstrap.min.css';

import React, { useState } from 'react';

function App() {
  const [showContent, setShowContent] = useState(true);
  return (
    <div className="min-vh-100" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #e3f2fd 50%, #fffde7 100%)' }}>
      <Component2 />
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div
              className="card shadow-lg border-0"
              style={{
                backgroundColor: '#f1f8e9',
                borderRadius: '2rem',
                border: '6px solid',
                borderImage: 'linear-gradient(135deg, #e3f2fd 0%, #f1f8e9 50%, #fffde7 100%) 1',
                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)',
              }}
            >
              <div
                className="card-body"
                style={{
                  backgroundColor: '#e3f2fd',
                  borderRadius: '1.5rem',
                  boxShadow: '0 4px 16px 0 rgba(31, 38, 135, 0.07)',
                }}
              >
                <div className="alert alert-info text-center mb-4" role="alert">
                  Welcome to the Stylish React App!
                </div>
                <div className="text-center mb-3">
                  <button className="btn btn-primary btn-sm" onClick={() => setShowContent(!showContent)}>
                    {showContent ? 'Hide Content' : 'Show Content'}
                  </button>
                </div>
                {showContent && <Component1 />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;