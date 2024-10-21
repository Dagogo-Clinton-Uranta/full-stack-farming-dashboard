
//HOW TO SUBTRACT BETWEEN 2 DATES

// Define two dates
const date1 = new Date('2024-10-10T12:00:00');  // Example date
const date2 = new Date('2024-10-08T21:10:23.619Z');  // Another example date

// Subtract the two dates (in milliseconds)
const differenceInMilliseconds = date1.getTime() - date2.getTime();

// Convert milliseconds to a more readable format
const differenceInSeconds = Math.floor(differenceInMilliseconds / 1000); // in seconds
const differenceInMinutes = Math.floor(differenceInMilliseconds / (1000 * 60)); // in minutes
const differenceInHours = Math.floor(differenceInMilliseconds / (1000 * 60 * 60)); // in hours
const differenceInDays = Math.floor(differenceInMilliseconds / (1000 * 60 * 60 * 24)); // in days

// Output the difference
console.log(`Difference in milliseconds: ${differenceInMilliseconds}`);
console.log(`Difference in seconds: ${differenceInSeconds}`);
console.log(`Difference in minutes: ${differenceInMinutes}`);
console.log(`Difference in hours: ${differenceInHours}`);
console.log(`Difference in days: ${differenceInDays}`);


//COMMON METHODS USED WITH DATE OBJECT

const dateFromMilliseconds = new Date(1600000000000); 
//YOU CAN PUT A MILLISECONDS AMOUNT AND IT WILL GENERATE DATE BASED ON MILLISECONDS FROM JAN 1 1970
const specificDate = new Date('2024-10-15T12:00:00Z');
//YOU CAN GENERATE A DATE  FROM A  DATE STRING

const dateWithComponents = new Date(2024, 9, 15, 12, 0, 0, 0); // October is month 9 (0-indexed)
//new Date(year, month, day, hours, minutes, seconds, milliseconds): 
//Creates a Date object by specifying each component.


const milliseconds = new Date().getTime();
//Returns the number of milliseconds since January 1, 1970.


const year = new Date().getFullYear();
//getFullYear(): Returns the year (4 digits).

const month = new Date().getMonth();
//getMonth(): Returns the month (0-indexed, so January is 0 and December is 11).


const hours = new Date().getHours();
// getHours(): Returns the hour (0–23).

const minutes = new Date().getMinutes();
//getMinutes(): Returns the minutes (0–59).

const seconds = new Date().getSeconds();
//getSeconds(): Returns the seconds (0–59).


const milliseconds2 = new Date().getMilliseconds();
//getMilliseconds(): Returns the milliseconds (0–999).


const timezoneOffset = new Date().getTimezoneOffset();
//getTimezoneOffset(): Returns the difference, in minutes, between the local time and UTC.

export interface User {
  id: number;
  name: string;
  activatedOn: Date;
  deactivatedOn: Date | null;
  customerId: number;
}

export interface Subscription {
  id: number;
  customerId: number;
  monthlyPriceInCents: number;
}




export function monthlyCharge(yearMonth: string, subscription: Subscription | null, users: User[]): number {
    // Parse the year and month from the input string
    const [year, month] = yearMonth.split('-').map(Number);
    const startOfMonth = new Date(year, month - 1, 1); // First day of the given month
    const endOfMonth = lastDayOfMonth(startOfMonth); // Last day of the given month
  
    let totalChargeInCents = 0;
  
    users.forEach(user => {
      // Determine the user's effective active period in the given month
      const activationDate = user.activatedOn;
      const deactivationDate = user.deactivatedOn;
  
      // Find the actual start and end date of subscription within the month
      const activeStart = activationDate > startOfMonth ? activationDate : startOfMonth; // If activation is in this month or before it
      const activeEnd = deactivationDate ? (deactivationDate < endOfMonth ? deactivationDate : endOfMonth) : endOfMonth; // If deactivated, use the date, otherwise the last day of the month
  
      // Calculate the number of active days in the given month for this user
      if (activeStart <= activeEnd) {
        const daysActive = (activeEnd.getTime() - activeStart.getTime()) / (1000 * 60 * 60 * 24) + 1; // +1 to include both start and end days
        const daysInMonth = (endOfMonth.getTime() - startOfMonth.getTime()) / (1000 * 60 * 60 * 24) + 1;
  
        // Calculate user's share of the subscription for this month
        if (subscription && subscription.customerId === user.customerId) {
          const monthlyChargeForUser = (daysActive / daysInMonth) * subscription.monthlyPriceInCents;
          totalChargeInCents += Math.round(monthlyChargeForUser); // Round to avoid decimal values in cents
        }
      }
    });
  
    return totalChargeInCents; // Total charge in cents for the month
  }
  


  function firstDayOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1)
  }
  
  /**
    Takes a Date object and returns a Date which is the last day
    of that month. For example:
  
    lastDayOfMonth(new Date(2022, 3, 17)) // => new Date(2022, 3, 31)
  
    Input type: Date
    Output type: Date
  **/
  function lastDayOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0)
  }
  
  /**
    Takes a Date object and returns a Date which is the next day.
    For example:
  
    nextDay(new Date(2022, 3, 17)) // => new Date(2022, 3, 18)
    nextDay(new Date(2022, 3, 31)) // => new Date(2022, 4, 1)
  
    Input type: Date
    Output type: Date
  **/
  function nextDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1)
  }