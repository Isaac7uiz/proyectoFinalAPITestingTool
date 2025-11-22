import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestEditor } from './request-editor';

describe('RequestEditor', () => {
  let component: RequestEditor;
  let fixture: ComponentFixture<RequestEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
