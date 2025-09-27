# Comment System

A modern, responsive comment system built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 💬 **Comment Management**: Add, view, and sort comments
- 👤 **User Selection**: Choose from predefined users with avatars
- 🎨 **Modern UI**: Clean, responsive design with hover effects
- 📱 **Mobile Friendly**: Works perfectly on all devices
- 🔍 **User Details**: Click on avatars to view user information
- ⚡ **Fast Performance**: Built with Next.js for optimal speed

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: SVG(resuable)
- **Build Tool**: Turbopack

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/comment-system.git
   cd comment-system
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This project is optimized for deployment on:

- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**

## Project Structure

```
src/
├── components/
│   ├── icons/          # Reusable icon components
│   ├── ui/             # UI components (Button, Dialog, etc.)
│   ├── CommentForm.tsx # Comment submission form
│   ├── CommentsList.tsx # Comments display and sorting
│   └── UserDetailsModal.tsx # User information modal
├── mock/               # Mock data (comments & users)
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
