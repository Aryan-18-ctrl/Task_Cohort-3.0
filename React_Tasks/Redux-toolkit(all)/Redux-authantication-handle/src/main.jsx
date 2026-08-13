import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Routes/AppRoute.jsx'
import AppRoute from './Routes/AppRoute.jsx'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { store } from './app/store.jsx'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'


const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
  <Provider store={store}>
      <AppRoute/>
      <Toaster
  position="top-right"
  reverseOrder={false}
/>
 </Provider>
  </QueryClientProvider>

)
