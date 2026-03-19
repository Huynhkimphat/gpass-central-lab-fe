import { ReportSearchParams } from './type';

const DEFAULT_RANGE_DAYS = 90;

export function getDefaultFromDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - DEFAULT_RANGE_DAYS);
  return d.toISOString().split('T')[0]; // YYYY-MM-DD
}

export function getDefaultToDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function parseSearchParams(
  params: Partial<Record<string, string>>
): Partial<ReportSearchParams> {
  return {
    fromDate: params['fromDate'] ?? getDefaultFromDate(),
    toDate: params['toDate'] ?? getDefaultToDate(),
    page: params['page'] ?? '1',
    size: params['size'] ?? '10',
    ...(params['q'] && { q: params['q'] }),
    ...(params['service'] && { service: params['service'] }),
    ...(params['branch'] && { branch: params['branch'] }),
  };
}

export function toApiParams(query: Partial<ReportSearchParams>) {
  return {
    from_date: query.fromDate
      ? Math.floor(new Date(query.fromDate).getTime() / 1000)
      : undefined,
    to_date: query.toDate
      ? Math.floor(new Date(query.toDate).getTime() / 1000)
      : undefined,
  };
}
