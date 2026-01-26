export enum TestStatus {
  PASS = 'pass',
  FAIL = 'fail',
}

export interface TestResult {
  parameter: string;
  method: string;
  unit: string;
  result: number;
  limit: number;
  status: TestStatus;
}

export interface ApplicationTestResults {
  applicationId: string;
  applicationNumber: string;
  clientName: string;
  clientId: string;
  sampleType: string;
  collectionDate: string;
  temperature: string;
  testResults: TestResult[];
  createdAt: string;
}

export interface UserTestResultsResponse {
  message: string;
  data: ApplicationTestResults[];
}
