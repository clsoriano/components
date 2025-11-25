import { TestBed } from '@angular/core/testing';

import { LoadComponentsService } from './load-components.service';

describe('LoadComponentsService', () => {
  let service: LoadComponentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoadComponentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
