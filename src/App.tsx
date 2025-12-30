import { CCTVEnquiryForm } from './components/CCTVEnquiryForm';
import Snowfall from 'react-snowfall';

function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">
      <Snowfall 
        color="#60a5fa"
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 0,
        }}
        snowflakeCount={150}
        radius={[0.5, 3.0]}
      />
      <div className="relative z-10">
        <CCTVEnquiryForm />
      </div>
    </div>
  );  
}

export default App;
