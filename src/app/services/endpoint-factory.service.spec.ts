import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EndpointFactoryService } from './endpoint-factory.service';
import content from '../../assets/api.json';

describe('EndpointFactoryService', () => {
  let service: EndpointFactoryService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EndpointFactoryService]
    });
    service = TestBed.inject(EndpointFactoryService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have made one request to GET data from expected URL', () => {
    service.getLoadData().subscribe((data) => {
      expect(data).toEqual(content);
    });

    const req = http.expectOne(service.loadDataUrl);
    expect(req.request.method).toEqual('GET');
    req.flush(content);
  });

});
