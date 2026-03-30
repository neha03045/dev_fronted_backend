# User Management System

This is a standalone Next.js frontend application for managing users, built with React and TypeScript. It provides a user interface for creating, reading, and updating user records using local state management and sample data.

## Features

- User table with pagination and search
- Add new users via modal form
- Edit existing users
- Responsive design with Material-UI components
- Context-based state management for users

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The page auto-updates as you edit the file.

## Project Structure

- `app/`: Next.js app directory with main pages and layout
- `components/`: Reusable UI components (UserTable, UserFormModal, etc.)
- `context/`: React context for user state management
- `hooks/`: Custom hooks for form handling
- `types/`: TypeScript type definitions
- `constants/`: Sample user data (for development)

## Application Flow

The application follows a simple CRU (Create, Read, Update) workflow for user management:

### Initial Load
- When the app starts, it loads sample user data from `constants/usersdata.ts`
- The data is stored in the `UserContext` for global state management
- The main page (`app/page.tsx`) renders the `UserTable` component, displaying all users in a paginated table

### Viewing Users
- Users are displayed in a table format with columns for ID, name, email, role, and actions
- The table includes search functionality to filter users by name or email
- Pagination allows browsing through large lists of users

### Adding a New User
- Click the "Add User" button in the toolbar
- A modal form (`UserFormModal`) opens with input fields for name, email, and role
- Fill in the required information and submit the form
- The new user is added to the context state and immediately appears in the table
- The modal closes automatically after successful submission

### Editing a User
- Click the "Edit" button (pencil icon) next to any user in the table
- The same modal form opens, pre-filled with the user's current information
- Modify the fields as needed and submit
- The user data is updated in the context state and reflected in the table

### State Management
- All user operations are handled through the `UserContext` using React's Context API
- The context provides methods for adding, updating, and deleting users
- Changes are reflected across all components that consume the context
- Data persists only during the session (no backend storage yet)

### Form Validation
- The user form includes basic validation for required fields
- Email format validation ensures proper email addresses
- The `useUserForm` hook manages form state and validation logic

## Technologies Used

- Next.js 16.2.1
- React 19.2.4
- TypeScript 5.x
- Material-UI 7.3.9
- Context API (built-in React)
