/** 时间分量。 */
export interface TimeParts {
  /** 小时，0–23。 */
  hours: number;
  /** 分钟，0–59。 */
  minutes: number;
  /** 秒，0–59。 */
  seconds: number;
}

const TIME_PATTERN = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;
const DAY_SECONDS = 86_400;

const pad = (value: number): string => String(value).padStart(2, '0');

const clampNumber = (value: number, max: number): number => Math.min(max, Math.max(0, value));

/**
 * 解析时间字符串 `HH:mm` 或 `HH:mm:ss`。
 * @en Parse `HH:mm` or `HH:mm:ss`.
 * @param value 时间字符串。
 * @returns 时间分量或 `null`。
 */
export const parseTime = (value: string | null | undefined): TimeParts | null => {
  if (!value) return null;
  const matched = TIME_PATTERN.exec(value.trim());
  if (!matched) return null;
  const hours = Number(matched[1]);
  const minutes = Number(matched[2]);
  const seconds = Number(matched[3] ?? 0);
  if (hours > 23 || minutes > 59 || seconds > 59) return null;
  return { hours, minutes, seconds };
};

/**
 * 时间分量转当天秒数。
 * @en Convert time parts to seconds within the day.
 */
export const partsToSeconds = (parts: TimeParts): number =>
  parts.hours * 3600 + parts.minutes * 60 + parts.seconds;

/**
 * 当天秒数转时间分量，越界按整天取模。
 * @en Convert seconds within the day to time parts, wrapping by day.
 */
export const secondsToParts = (seconds: number): TimeParts => {
  const normalized = ((Math.round(seconds) % DAY_SECONDS) + DAY_SECONDS) % DAY_SECONDS;
  return {
    hours: Math.floor(normalized / 3600),
    minutes: Math.floor((normalized % 3600) / 60),
    seconds: normalized % 60,
  };
};

/**
 * 按模板格式化时间；支持 `HH`、`mm`、`ss`。
 * @en Format time parts; supports `HH`, `mm` and `ss`.
 * @param parts 时间分量。
 * @param pattern 格式模板，默认 `HH:mm`。
 * @returns 格式化文本。
 */
export const formatTimeParts = (parts: TimeParts | null, pattern = 'HH:mm'): string => {
  if (!parts) return '';
  const tokens: Record<string, string> = {
    HH: pad(clampNumber(parts.hours, 23)),
    mm: pad(clampNumber(parts.minutes, 59)),
    ss: pad(clampNumber(parts.seconds, 59)),
  };
  return pattern.replace(/HH|mm|ss/g, (token) => tokens[token] ?? token);
};

/**
 * 格式化时间字符串。
 * @en Format a time string.
 */
export const formatTime = (value: string | null | undefined, pattern = 'HH:mm'): string =>
  formatTimeParts(parseTime(value), pattern);

/**
 * 归一化时间字符串为指定模板。
 * @en Normalize a time string to the given pattern.
 */
export const normalizeTime = (
  value: string | null | undefined,
  pattern = 'HH:mm',
): string | null => {
  const parts = parseTime(value);
  return parts ? formatTimeParts(parts, pattern) : null;
};

/**
 * 是否使用秒列。
 * @en Whether the format includes a seconds column.
 */
export const usesSeconds = (pattern = 'HH:mm'): boolean => pattern.includes('ss');

/**
 * 生成列选项，分钟按步长过滤。
 * @en Build column options; minutes are filtered by step.
 * @param max 最大值。
 * @param step 步长，仅分钟列使用。
 */
export const buildOptions = (max: number, step = 1): number[] => {
  const stride = Math.max(1, Math.round(step));
  const values: number[] = [];
  for (let value = 0; value < max; value += stride) values.push(value);
  return values;
};

/**
 * 比较两个时间的先后。
 * @en Compare two times; negative when left is earlier.
 */
export const compareTime = (left: TimeParts, right: TimeParts): number =>
  partsToSeconds(left) - partsToSeconds(right);

/**
 * 把时间收敛到 `[min, max]` 区间。
 * @en Clamp a time into the `[min, max]` range.
 * @param value 时间字符串。
 * @param min 下界。
 * @param max 上界。
 * @param pattern 输出模板。
 * @returns 收敛后的时间字符串或 `null`。
 */
export const clampTime = (
  value: string | null | undefined,
  min?: string | null,
  max?: string | null,
  pattern = 'HH:mm',
): string | null => {
  const parts = parseTime(value);
  if (!parts) return null;
  const lower = parseTime(min);
  const upper = parseTime(max);
  let seconds = partsToSeconds(parts);
  if (lower && seconds < partsToSeconds(lower)) seconds = partsToSeconds(lower);
  if (upper && seconds > partsToSeconds(upper)) seconds = partsToSeconds(upper);
  return formatTimeParts(secondsToParts(seconds), pattern);
};

/**
 * 候选时间是否落在允许区间内。
 * @en Whether a candidate time falls within the allowed range.
 */
export const isTimeWithin = (
  candidate: TimeParts,
  min?: string | null,
  max?: string | null,
): boolean => {
  const seconds = partsToSeconds(candidate);
  const lower = parseTime(min);
  const upper = parseTime(max);
  if (lower && seconds < partsToSeconds(lower)) return false;
  if (upper && seconds > partsToSeconds(upper)) return false;
  return true;
};
