import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ClientDashboardModule } from '../client-dashboard.module';
import { BookingComponent } from './booking.component';

describe('BookingComponent', () => {
  let component: BookingComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ClientDashboardModule],
      providers: [
        BookingComponent,
        provideHttpClient(),
        provideRouter([]),
        { provide: AuthService, useValue: {} },
      ],
    });

    component = TestBed.inject(BookingComponent);
    component.company.openingHours = [
      { dayOfWeek: 'Monday', startTime: '09:00', endTime: '10:00' },
      { dayOfWeek: 'Tuesday', startTime: '09:30', endTime: '10:30' },
    ];
  });

  it('requires a new time selection when the date changes', () => {
    component.onDateChange(new Date(2026, 10, 30));
    component.onTimeChange('09:30');

    component.onDateChange(new Date(2026, 11, 1));

    expect(component.availableTimes).toEqual(['09:30', '10:00']);
    expect(component.selectedTime).toBeNull();
  });

  it('clears the time selection and available times when the date is cleared', () => {
    component.onDateChange(new Date(2026, 10, 30));
    component.onTimeChange('09:30');

    component.onDateChange(null);

    expect(component.selectedDate).toBeNull();
    expect(component.selectedTime).toBeNull();
    expect(component.availableTimes).toEqual([]);
  });

  it('clears the date and its available times when the service changes', () => {
    component.onDateChange(new Date(2026, 10, 30));
    component.onTimeChange('09:30');

    component.onServiceChange({ id: 2 });

    expect(component.selectedDate).toBeNull();
    expect(component.selectedTime).toBeNull();
    expect(component.availableTimes).toEqual([]);
  });
});
