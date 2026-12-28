# Servitium Hub | Frontend

Web application for discovering local businesses, booking services and managing personal reservations.

Servitium Hub is an individual full-stack project developed during my Java Full-Stack training at Technofutur TIC, combining an Angular frontend with a Spring Boot REST API.

[Backend Repository](https://github.com/tomashm9/servitium-hub-back) · [LinkedIn](https://www.linkedin.com/in/tomashm9/)

---

## Features

- User registration and authentication
- JWT-based authentication and HTTP interception
- Location-based business discovery
- Company details and service information
- Appointment date and time selection
- Personal reservation dashboard
- Reservation status tracking
- Role-based navigation and route guards

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 18 | Frontend framework |
| TypeScript | Application logic |
| Angular Material | UI components |
| RxJS | Reactive programming |
| Angular Router | Navigation and lazy loading |
| Angular HttpClient | REST API communication |
| HTML5 | Page structure |
| SCSS | Styling |
| JWT | Authentication |

## Architecture

The application follows a modular, feature-based architecture.

| Directory | Responsibility |
|---|---|
| `core` | Authentication, interceptors, guards and core services |
| `features` | Application features and business functionality |
| `shared` | Reusable components and shared resources |
| `environments` | API configuration |
| `public/assets` | Images and static resources |

Feature modules are loaded through Angular Router using lazy loading.

## Booking Workflow

1. Search for businesses by location.
2. Select a company and explore its services.
3. Choose a service and an appointment date.
4. Select an available time slot.
5. Submit the reservation.
6. Review reservations and their status in the customer dashboard.

## Backend Integration

The frontend communicates with a Spring Boot REST API through Angular HttpClient.

HTTP interceptors manage the API base URL and attach JWT authentication tokens to outgoing requests.

[View backend documentation](https://github.com/tomashm9/servitium-hub-back)

## Getting Started

### Prerequisites

- Node.js 22.x
- npm
- Git
- Servitium Hub backend running locally for full functionality

### 1. Clone the repository

```bash
git clone https://github.com/tomashm9/servitium-hub-front.git
cd servitium-hub-front
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the API

The API base URL is defined in the environment files located in `src/environments/`.

The default local configuration is:

```typescript
export const environment = {
  baseUrl: 'http://localhost:8090/v1',
};
```

Make sure the backend is running on the corresponding port.

### 4. Start the development server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### 5. Build the application

```bash
npm run build
```

## Recent Improvements

### Customer reservation dashboard

Implemented a personal reservation section that retrieves bookings associated with the authenticated customer.

The dashboard displays service names, appointment dates, times and reservation statuses, with dedicated loading, empty and error states.

### Appointment scheduling

Corrected the reservation submission process to preserve the date and time selected by the customer.

This required coordinated changes across the Angular frontend and Spring Boot backend.

## Future Improvements

- Complete the business owner dashboard
- Improve mobile responsiveness
- Expand automated testing
- Improve accessibility and form validation
- Enhance the user experience throughout the booking process

## Author

**Tomás Mendes**

[GitHub](https://github.com/tomashm9) · [LinkedIn](https://www.linkedin.com/in/tomashm9/)
