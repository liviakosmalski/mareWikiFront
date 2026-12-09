import { TestBed } from '@angular/core/testing';

import { TableConfigService } from './tables-config';

describe('TableConfigService', () => {
  let service: TableConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TableConfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
