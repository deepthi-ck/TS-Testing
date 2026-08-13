const BLOCKED: Record<string, boolean> = {
  email: true,
  ssn: true,
  password: true,
  pan: true,
  dob: true,
  secret: true,
  token: true,
  apikey: true
};

export function info(eventName: string, fields: Record<string, string | number>): void {
  const parts = [eventName];
  Object.keys(fields).forEach((key) => {
    const compact = key.replace(/_/g, "").toLowerCase();
    if (BLOCKED[compact] || BLOCKED[key.toLowerCase()]) {
      return;
    }
    parts.push(key + "=" + fields[key]);
  });
  console.log(parts.join(" "));
}
