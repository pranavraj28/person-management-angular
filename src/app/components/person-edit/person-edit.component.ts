import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-person-edit',
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  personForm: FormGroup;
  personId: string | null = null;
  isEditMode: boolean = false;
  loading: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private personService: PersonService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.personForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(150)]],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10,15}$/)]]
    });
  }

  ngOnInit() {
    this.personId = this.route.snapshot.paramMap.get('id');
    
    if (this.personId) {
      this.isEditMode = true;
      this.loadPerson(this.personId);
    }
  }

  loadPerson(id: string) {
    this.loading = true;
    this.personService.getPersonById(id).subscribe(
      (person) => {
        this.personForm.patchValue(person);
        this.loading = false;
      },
      (error) => {
        console.error('Error loading person:', error);
        this.loading = false;
      }
    );
  }

  onSubmit() {
    if (this.personForm.invalid) {
      return;
    }

    this.loading = true;
    const personData: Person = this.personForm.value;

    if (this.isEditMode && this.personId) {
      this.personService.updatePerson(this.personId, personData).subscribe(
        () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        (error) => {
          console.error('Error updating person:', error);
          this.loading = false;
        }
      );
    } else {
      this.personService.createPerson(personData).subscribe(
        () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        (error) => {
          console.error('Error creating person:', error);
          this.loading = false;
        }
      );
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }
}