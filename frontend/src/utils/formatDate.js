/**
 * Formats a date with full customization options.
 * @param {Date | string | number} d - Date input (Date object, ISO string, or timestamp).
 * @param {Object} [options] - Configuration options.
 * @param {string} [options.locale='en-US'] - Locale for formatting (e.g. 'en-US', 'hi-IN', 'en-GB').
 * @param {'full' | 'long' | 'medium' | 'short'} [options.formatStyle='medium'] - Predefined verbosity level.
 * @param {boolean} [options.showDate=true] - Whether to include the date part.
 * @param {boolean} [options.showTime=false] - Whether to include the time part.
 * @param {boolean} [options.showWeekday=false] - Whether to include weekday name (e.g. Monday).
 * @param {boolean} [options.showSeconds=false] - Whether to include seconds in time.
 * @param {boolean} [options.hour12=true] - 12-hour (AM/PM) vs 24-hour clock.
 * @param {string} [options.timeZone] - IANA timezone string (e.g. 'Asia/Kolkata'). Defaults to local.
 * @param {string} [options.separator] - Custom separator to join date & time parts (default: ' ').
 * @param {string} [options.dateStyle] - Override: 'full' | 'long' | 'medium' | 'short' (uses Intl's built-in dateStyle instead of manual parts).
 * @param {string} [options.timeStyle] - Override: 'full' | 'long' | 'medium' | 'short' (uses Intl's built-in timeStyle instead of manual parts).
 * @returns {string} The formatted date/time string.
 */
export const formatDate = (d, options = {}) => {

    const date = new Date(d);

    if (isNaN(date.getTime())) {
        throw new Error(`formatDate: invalid date input "${d}"`);
    }

    const {
        locale = "en-US",
        showDate = true,
        showTime = false,
        showWeekday = false,
        showSeconds = false,
        hour12 = true,
        formatStyle = "medium",
        timeZone,
        separator = " ",
        dateStyle,
        timeStyle
    } = options;

    // Fast path: let Intl handle everything via its own dateStyle/timeStyle presets
    if (dateStyle || timeStyle) {
        const intlOptions = {};
        if (dateStyle) intlOptions.dateStyle = dateStyle;
        if (timeStyle) intlOptions.timeStyle = timeStyle;
        if (timeZone) intlOptions.timeZone = timeZone;
        return new Intl.DateTimeFormat(locale, intlOptions).format(date);
    }

    const formatOptions = {};

    if (showDate) {
        formatOptions.year = formatStyle === "short" ? "2-digit" : "numeric";
        formatOptions.month =
            formatStyle === "short" ? "numeric" :
                formatStyle === "full" ? "long" : "short"; // Jan vs January vs 01
        formatOptions.day = "numeric";
    }

    if (showWeekday) {
        formatOptions.weekday = formatStyle === "full" ? "long" : "short";
    }

    if (showTime) {
        formatOptions.hour = "2-digit";
        formatOptions.minute = "2-digit";
        if (showSeconds) formatOptions.second = "2-digit";
        formatOptions.hour12 = hour12;
    }

    if (timeZone) {
        formatOptions.timeZone = timeZone;
    }

    return new Intl.DateTimeFormat(locale, formatOptions)
        .format(date)
        .replace(/, /g, separator === " " ? ", " : separator); // custom separator support
};