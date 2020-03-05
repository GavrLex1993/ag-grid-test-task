import moment, { Moment } from 'moment';

export function format(value: any, dateFormat: string): string {
    const date: Moment = moment(value);
    return date.isValid ? date.format(dateFormat) : '';
}
