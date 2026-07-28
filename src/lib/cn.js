/**
 * Joins conditional class names without requiring an additional dependency.
 * Objects use their keys when their associated value is truthy.
 */
export function cn(...values) {
  return values
    .flat(Infinity)
    .flatMap((value) => {
      if (!value) {
        return [];
      }

      if (typeof value === 'object') {
        return Object.entries(value)
          .filter(([, isEnabled]) => Boolean(isEnabled))
          .map(([className]) => className);
      }

      return String(value).split(' ');
    })
    .filter(Boolean)
    .join(' ');
}

export default cn;
