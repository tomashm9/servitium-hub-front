# Servitium Hub | Frontend

Servitium Hub is an Angular application for browsing local businesses, booking appointments and checking reservation status. I built the frontend and the [Spring Boot API](https://github.com/tomashm9/servitium-hub-back) as an individual project during my full-stack Java training at Technofutur TIC.

## Application Preview

These screenshots show the Angular interface running locally with simulated API responses and a demo customer account.

| Home | Business details |
| --- | --- |
| [![Home page with location search](docs/screenshots/home.png)](docs/screenshots/home.png) | [![Barber shop photos, address and opening hours](docs/screenshots/company.png)](docs/screenshots/company.png) |
| **Booking** | **Customer dashboard** |
| [![Selecting an appointment date and time](docs/screenshots/booking.png)](docs/screenshots/booking.png) | [![Confirmed and pending reservations](docs/screenshots/dashboard.png)](docs/screenshots/dashboard.png) |

## Booking workflow

1. Browse businesses and open a company profile to view its gallery, address and opening hours.
2. Select **Book Now**, choose a service and pick a date and time.
3. Review the appointment and submit the reservation.
4. Sign in as a customer to review reservations and their status.

The search form passes the location to the dashboard. The dashboard currently displays the full company list. Time slots are calculated from opening hours in 30-minute intervals.

## Implementation

- **Angular 18 and TypeScript** with lazy-loaded feature modules.
- **Angular Material and SCSS** for the booking stepper, calendar and layout.
- **RxJS and HttpClient** for API requests and loading, empty and error states.
- **HTTP interceptors** for the API base URL and JWT bearer token.
- **Route guards** for the owner and manager dashboards.

| Directory | Responsibility |
| --- | --- |
| `src/app/core` | Authentication, guards, interceptors and routing |
| `src/app/features` | Home, company details, booking and dashboards |
| `src/app/shared` | Reusable UI components |
| `src/environments` | API configuration |
| `public/assets` | Images and static resources |

## Running locally

Install Node.js 22.x, npm and Git. Follow the [backend setup guide](https://github.com/tomashm9/servitium-hub-back) to run the API with PostgreSQL. The screenshots use demo responses. The application connects to the API by default.

```bash
git clone https://github.com/tomashm9/servitium-hub-front.git
cd servitium-hub-front
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). The default API base URL is `http://localhost:8090/v1`. If your backend uses another port, update `baseUrl` in the relevant files under `src/environments/`.

To compile a development build, run `npm run build -- --configuration development`.

## Recent improvements

### Customer reservations

I connected the dashboard to `GET /v1/reservations` so signed-in customers can see their reservations, including the date, time and status. The dashboard distinguishes between an empty list and a failed request.

### Appointment time

I fixed a bug that saved the form submission time as the appointment time. The Angular form now combines the selected date and time before sending the reservation to the Spring Boot API.

## Next steps

- Filter businesses by the location entered on the home page.
- Complete the business owner dashboard.
- Add automated tests for booking and reservation history.

## Author

[Tomás Mendes](https://github.com/tomashm9) · [LinkedIn](https://www.linkedin.com/in/tomashm9/)
