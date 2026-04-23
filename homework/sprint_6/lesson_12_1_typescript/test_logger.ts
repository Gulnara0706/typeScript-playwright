interface TestLog {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
}

interface Report {
  suiteName: string;
  totalTests: number;
  passed: number;
  failed: number;
}

type TestStatus = 'passed' | 'failed' | 'skipped';

type TestLogUpdate = Partial<TestLog>;

function createTestLog(id: string, name: string, status: TestStatus, duration: number): TestLog {
  return {
    id: id,
    name: name,
    status: status,
    duration: duration,
  };
}

function updateTestLog(log: TestLog, update: TestLogUpdate): TestLog {
  return {
    id: update.id ?? log.id,
    name: update.name ?? log.name,
    status: update.status ?? log.status,
    duration: update.duration ?? log.duration,
  };
}

const originalLog: TestLog = {
  id: 'test-001',
  name: 'Login',
  status: 'passed',
  duration: 150,
};
const updates: TestLogUpdate = {
  status: 'failed',
  duration: 400,
};

console.log(createTestLog('123', 'tyu', 'passed', 23));
console.log(updateTestLog(originalLog, updates));
