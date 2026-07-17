import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/styles.css'

// ไม่ใช้ StrictMode เพื่อเลี่ยงการ start/stop กล้องซ้ำใน dev
createRoot(document.getElementById('root')).render(<App />)
