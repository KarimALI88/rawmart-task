# Task Management Application

A modern task management application built with React and Vite, featuring a clean and responsive user interface for managing your daily tasks efficiently.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   The application will be available at `http://localhost:5173`

### Building for Production

```bash
# Build the application
npm run build
# or
yarn build

# Preview the production build
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── assets/        # Static assets (images, styles, etc.)
```

## 🌐 API Endpoints

The application is designed to work with the following RESTful API endpoints:

- `POST /api/register` - User registration
- `POST /api/login` - User authentication
- `GET /api/tasks` - Get all tasks
- `POST /api/create-task` - Create a new task
- `PUT /api/update-task/:id` - Update a task
- `DELETE /api/delete-task/:id` - Delete a task


## 🛠️ Development

### Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
VITE_API_BASE_URL=http://localhost:8000/api
# Add other environment variables here
```

### Available Scripts

- `dev` - Start development server
- `build` - Build for production
- `preview` - Preview production build
- `lint` - Run ESLint
- `format` - Format code with Prettier

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
