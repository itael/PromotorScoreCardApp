# Promotor Score Card App

A comprehensive Angular application with user authentication, role-based access control, and user management features using local storage for data persistence.

## Features

### 🔐 Authentication System
- Login/logout functionality
- Session management with local storage
- Default demo users for testing

### 👥 User Management
- Complete CRUD operations for users
- User status management (active/inactive)
- Role assignment and management
- Search and filter capabilities

### 🎭 Role-Based Access Control
- Hierarchical role system (Admin, Manager, User)
- Permission-based access control
- Role management with custom permissions
- Route protection based on user roles

### 📄 Page Management
- Dynamic page creation and management
- Role-based page access control
- HTML content editor with preview
- Page status management

### 📊 Reports Dashboard
- User analytics and statistics
- Role distribution charts
- System health monitoring
- Recent activity tracking

## Default Login Credentials

For testing purposes, the application comes with pre-configured users:

- **Admin**: 
  - Username: `admin`
  - Password: any (for demo purposes)
  - Access: Full system access

- **Manager**: 
  - Username: `manager`
  - Password: any
  - Access: Management level access

- **User**: 
  - Username: `user`
  - Password: any
  - Access: Standard user access

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/              # Main dashboard
│   │   ├── login/                  # Authentication
│   │   ├── user-management/        # User CRUD operations
│   │   ├── role-management/        # Role management
│   │   ├── page-management/        # Page management
│   │   ├── reports/                # Analytics dashboard
│   │   └── unauthorized/           # Access denied page
│   ├── services/
│   │   ├── auth.service.ts         # Authentication logic
│   │   ├── user.service.ts         # User management
│   │   ├── role.service.ts         # Role management
│   │   └── page.service.ts         # Page management
│   ├── guards/
│   │   ├── auth.guard.ts           # Authentication guard
│   │   └── role.guard.ts           # Role-based access guard
│   └── app.routes.ts               # Application routing
```

## Technical Stack

- **Angular 20+** with zoneless change detection
- **TypeScript** for type safety
- **SCSS** for styling
- **RxJS** for reactive programming
- **Local Storage** for data persistence
- **Standalone Components** architecture

## Data Storage

All application data is stored in the browser's local storage:
- `currentUser`: Currently logged-in user session
- `users`: User accounts and profiles  
- `roles`: Role definitions and permissions
- `pages`: Dynamic pages and content

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
