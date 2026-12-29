import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import ReportItem from './pages/ReportItem';
import BrowseItems from './pages/BrowseItems';
import ItemDetails from './pages/ItemDetails';
export default function App(){return <BrowserRouter><div className="app-shell"><Navbar/><main><Routes><Route path="/" element={<Dashboard/>}/><Route path="/report" element={<ReportItem/>}/><Route path="/browse" element={<BrowseItems/>}/><Route path="/items/:id" element={<ItemDetails/>}/><Route path="*" element={<Dashboard/>}/></Routes></main><footer><span>Made for a kinder campus <b>✳</b></span><span className="student-id"><strong>Amol Srivastava</strong><i/><strong>Roll no. 2500320100177</strong></span></footer></div></BrowserRouter>;}
