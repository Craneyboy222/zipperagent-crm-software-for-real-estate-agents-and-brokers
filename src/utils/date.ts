import moment from 'moment';

export function formatDate(date: Date, format: string = 'YYYY-MM-DD'): string {
  return moment(date).format(format);
}

export function parseDate(dateString: string, format: string = 'YYYY-MM-DD'): Date {
  return moment(dateString, format).toDate();
}

export function addDays(date: Date, days: number): Date {
  return moment(date).add(days, 'days').toDate();
}