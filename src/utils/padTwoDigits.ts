export function padTwoDigits(value: string): string {
    if (!/^\d+$/.test(value)) {
        throw new Error('Value must contain only digits');
    }

    return value.length === 1 ? `0${value}` : value;
}