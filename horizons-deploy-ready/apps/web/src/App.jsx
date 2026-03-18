import { pb } from './lib/pocketbase'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
export default function App(){const user=pb.authStore.model; if(!user)return <Login/>; return <Dashboard/>}