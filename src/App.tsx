import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import { Button } from "@/components/ui/button"
import Layout from './components/Layout'
import { ThemeProvider
 } from './context/theme-provider'
import Dashboard from './Pages/Dashboard'
import Citypage from './Pages/Citypage'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions:{
    queries:{
      staleTime : 5 * 60 * 1000 , // 5 min , refresh data 
      gcTime : 10 * 60 * 1000, // clean data from cache , garbage collection time
      retry : false,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {


  return (
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
     <ThemeProvider defaultTheme="dark" >
      <Layout>
        {/* //here we are writing children */}
        <Routes>
         <Route path='/' element = {<Dashboard/>} />
         <Route path='/city/:cityName' element= {<Citypage/>}/>
        </Routes>
      </Layout>
     </ThemeProvider>
    </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={true} />
    </QueryClientProvider>
  )
}

export default App
