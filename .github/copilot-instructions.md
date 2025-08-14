<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Promotor Score Card App - Copilot Instructions

This is an Angular application with user authentication, role-based access control, and user management features using local storage.

## Project Structure
- **Services**: Authentication, user management, role management, and page management services
- **Components**: Login, dashboard, user management, role management, page management, and reports
- **Guards**: Authentication guard and role-based access guard
- **Storage**: All data is stored in browser's local storage

## Key Features
1. **Authentication System**: Login/logout with local storage session management
2. **Role-Based Access Control**: Admin, Manager, and User roles with hierarchical permissions
3. **User Management**: Full CRUD operations for users
4. **Role Management**: Create and manage roles with specific permissions
5. **Page Management**: Dynamic page creation with role-based access
6. **Reports Dashboard**: Analytics and system overview

## Development Guidelines
- Use Angular standalone components
- Implement reactive forms with validation
- Follow consistent styling patterns
- Use TypeScript interfaces for type safety
- Implement proper error handling
- Use Angular services for business logic
- Follow Angular style guide conventions

## Default Credentials
- **Admin**: username: admin, password: any
- **Manager**: username: manager, password: any  
- **User**: username: user, password: any

## Technical Stack
- Angular 20+ with zoneless change detection
- TypeScript
- SCSS for styling
- RxJS for reactive programming
- Local Storage for data persistence
- Standalone components architecture
