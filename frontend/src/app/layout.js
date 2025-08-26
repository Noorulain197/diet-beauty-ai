import './globals.css'

export const metadata = {
  title: 'Diet & Beauty AI',
  description: 'Your personal AI-powered diet & beauty assistant',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white min-h-screen">
        {children}
      </body>
    </html>
  )
}
