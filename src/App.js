import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css'
import DiagnosticLanding from './component/DiagnosticLanding';
import Wheel from './component/Wheel';
import Email from './component/Email';
import ReferralEntry from './component/ReferralEntry';
import ReferralProgress from './component/ReferralProgress';
import RouteMetadata from './component/RouteMetadata';


function App() {
  return (
    <Router>
       <RouteMetadata />
       <div className="App">
      <Routes>
        <Route path="/" element={<DiagnosticLanding />} />
        <Route path='/assessment' element={<Wheel />} />
        <Route path='result' element={<Email />} />
        <Route path='email' element={<Email />} />
        <Route path='s/:code' element={<ReferralEntry />} />
        <Route path='referrer' element={<ReferralEntry />} />
        <Route path='progress' element={<ReferralProgress />} />
      </Routes>
    </div>
    </Router>

  );
}

export default App;
