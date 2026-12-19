import '../src/index.css'
import '../src/App.css'
import '../src/pages.css'

export const metadata = {
  title: 'Autocares Blanco',
  description: 'Alquiler de autobuses y minibuses para viajar juntos.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
