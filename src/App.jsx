import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Bucket from './pages/Bucket';
import AddItem from './pages/AddItem';
import Login from './pages/Login';
import { BucketProvider } from './context/BucketContext';
import Signup from './pages/Signup';

function App() {
  return (
  <BucketProvider>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bucket" element={<Bucket />} />
      <Route path="/add-item" element={<AddItem />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>

  </BucketProvider>
);
}

export default App;